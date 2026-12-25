import crypto from 'crypto';
import type { WebSocket } from 'ws';
import { ALL_PLAYERS, buildRoundPlans } from '../src/data/players';
import type {
  DifficultyMode,
  FormatMode,
  LeagueFilter,
  PlayerSide,
  RoundPlan,
} from '../src/types/game';
import { FORMATIONS } from '../src/types/game';
import type {
  ClientToServerMessage,
  OnlineOutcomeReason,
  OnlinePhase,
  OnlineReactionCode,
  OnlineRoomSettings,
  OnlineRoomSnapshot,
  OnlineSeatSummary,
  OnlineSettledOutcome,
  ServerToClientMessage,
} from '../src/types/online';

const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ROOM_CODE_LENGTH = 5;
const MAX_ACTIVE_ROOMS = 500;
const STALE_ROOM_MS = 30 * 60 * 1000;
const OPENING_TIMER_MS = 12_000;
const RAISE_TIMER_MS = 10_000;
const FAST_RAISE_TIMER_MS = 7_000;
const FAST_RAISE_THRESHOLD = 6;
const ROUND_RESULT_AUTO_ADVANCE_MS = 15_000;
const DISCONNECT_GRACE_MS = 30_000;
const MIN_RESUME_MS = 2_500;
const BID_RATE_LIMIT_MS = 180;
const REACTION_RATE_LIMIT_MS = 800;
const IP_WINDOW_MS = 60_000;
const MAX_CREATES_PER_IP = 8;
const MAX_JOINS_PER_IP = 20;
const MAX_RECONNECTS_PER_IP = 30;
const SOCKET_MSG_WINDOW_MS = 10_000;
const MAX_MSGS_PER_SOCKET_WINDOW = 60;
const MAX_PINGS_PER_SOCKET_WINDOW = 10;

const VALID_FORMATS = new Set<FormatMode>(['5v5', '6v6', '11v11']);
const VALID_DIFFICULTIES = new Set<DifficultyMode>(['easy', 'medium', 'hard']);
const VALID_LEAGUES = new Set<LeagueFilter>(['top5', 'arab']);
const VALID_REACTIONS = new Set<OnlineReactionCode>([
  'fire',
  'shock',
  'money',
  'laugh',
  'clap',
  'hurry',
  'leave_it',
  'cant_afford',
  'broke',
  'steal',
  'regret',
]);

interface SeatInternal {
  seat: 0 | 1;
  name: string;
  tokenHash: Buffer;
  ws: WebSocket | null;
  connected: boolean;
  budget: number;
  initialBudget: number;
  picks: PlayerSide['picks'];
  readyNext: boolean;
  rematchReady: boolean;
  lastBidAt: number;
  lastReactionAt: number;
}

interface RoomInternal {
  code: string;
  hostSeat: 0 | 1;
  phase: OnlinePhase;
  settings: OnlineRoomSettings;
  seats: [SeatInternal | null, SeatInternal | null];
  plans: RoundPlan[];
  roundIndex: number;
  bidding: {
    currentBid: number;
    highBidder: 0 | 1 | null;
    raisesCount: number;
    passed: [boolean, boolean];
    turnEndsAt: number;
    timerDurationMs: number;
    pausedRemainingMs: number | null;
  } | null;
  lastOutcome: OnlineSettledOutcome | null;
  nextRoundEndsAt: number | null;
  pausedEndsAt: number | null;
  pauseReasonAr: string | null;
  resultPausedRemainingMs: number | null;
  outcomes: OnlineSettledOutcome[];
  poolNotice: string | null;
  usedIds: Set<string>;
  matchNumber: number;
  timerHandle: NodeJS.Timeout | null;
  timerGen: number;
  lastActivityAt: number;
}

interface SocketBinding {
  roomCode: string;
  seat: 0 | 1;
}

function hashToken(token: string): Buffer {
  return crypto.createHash('sha256').update(token, 'utf8').digest();
}

function tokensEqual(aHash: Buffer, candidateToken: string): boolean {
  const bHash = hashToken(candidateToken);
  if (aHash.length !== bHash.length) return false;
  return crypto.timingSafeEqual(aHash, bHash);
}

function generateRoomCode(existing: Map<string, RoomInternal>): string {
  for (let attempt = 0; attempt < 40; attempt++) {
    let code = '';
    for (let i = 0; i < ROOM_CODE_LENGTH; i++) {
      code += ROOM_CODE_ALPHABET[crypto.randomInt(ROOM_CODE_ALPHABET.length)];
    }
    if (!existing.has(code)) return code;
  }
  return crypto.randomBytes(3).toString('hex').toUpperCase().slice(0, ROOM_CODE_LENGTH);
}

function generatePlayerToken(): string {
  return crypto.randomBytes(20).toString('base64url');
}

function sanitizeName(raw: unknown, fallback: string): string {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 16);
  return cleaned || fallback;
}

function sanitizeRoomCode(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (cleaned.length !== ROOM_CODE_LENGTH) return null;
  return cleaned;
}

function sanitizeSettings(raw: unknown): OnlineRoomSettings | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const format = obj.format as FormatMode;
  const difficulty = obj.difficulty as DifficultyMode;
  if (!VALID_FORMATS.has(format) || !VALID_DIFFICULTIES.has(difficulty)) return null;
  const includeRetired = Boolean(obj.includeRetired);

  const rawBudget = Number(obj.initialBudget);
  const initialBudget =
    Number.isFinite(rawBudget) && Number.isInteger(rawBudget)
      ? Math.max(40, Math.min(500, rawBudget))
      : FORMATIONS[format].defaultBudget;

  const rawLeagues = Array.isArray(obj.selectedLeagues) ? obj.selectedLeagues : [];
  const selectedLeagues = Array.from(
    new Set(rawLeagues.filter((x): x is LeagueFilter => VALID_LEAGUES.has(x as LeagueFilter)))
  );
  if (selectedLeagues.length === 0) selectedLeagues.push('top5', 'arab');

  return {
    format,
    difficulty,
    includeRetired,
    initialBudget,
    selectedLeagues,
  };
}

function safeSend(ws: WebSocket | null, payload: ServerToClientMessage): void {
  if (!ws || ws.readyState !== 1) return;
  try {
    ws.send(JSON.stringify(payload));
  } catch {
    // Ignore write failure on closing socket
  }
}

export class RoomManager {
  private readonly rooms = new Map<string, RoomInternal>();
  private readonly socketBindings = new WeakMap<WebSocket, SocketBinding>();
  private readonly ipCreates = new Map<string, number[]>();
  private readonly ipJoins = new Map<string, number[]>();
  private readonly ipReconnects = new Map<string, number[]>();
  private readonly socketMsgs = new WeakMap<WebSocket, number[]>();
  private readonly socketPings = new WeakMap<WebSocket, number[]>();
  private cleanupInterval: NodeJS.Timeout;

  constructor() {
    this.cleanupInterval = setInterval(() => this.cleanupStaleRooms(), 60_000);
    this.cleanupInterval.unref?.();
  }

  public dispose(): void {
    clearInterval(this.cleanupInterval);
    for (const room of this.rooms.values()) {
      this.clearRoomTimer(room);
    }
    this.rooms.clear();
    this.ipCreates.clear();
    this.ipJoins.clear();
    this.ipReconnects.clear();
  }

  public getRoomCount(): number {
    return this.rooms.size;
  }

  private checkIpQuota(map: Map<string, number[]>, ip: string, max: number): boolean {
    const key = ip && ip.trim() ? ip.trim() : 'unknown';
    const now = Date.now();
    const list = (map.get(key) || []).filter((ts) => now - ts < IP_WINDOW_MS);
    if (list.length >= max) {
      map.set(key, list);
      return false;
    }
    list.push(now);
    map.set(key, list);
    return true;
  }

  private checkSocketQuota(map: WeakMap<WebSocket, number[]>, ws: WebSocket, max: number): boolean {
    const now = Date.now();
    const list = (map.get(ws) || []).filter((ts) => now - ts < SOCKET_MSG_WINDOW_MS);
    if (list.length >= max) {
      map.set(ws, list);
      return false;
    }
    list.push(now);
    map.set(ws, list);
    return true;
  }

  private pauseRoomForDisconnect(room: RoomInternal, seatName: string, now: number): void {
    // Pause active round clock for up to 30s so a brief drop or WhatsApp switch doesn't forfeit immediately
    if (room.phase === 'BIDDING' && room.bidding && room.pausedEndsAt === null) {
      const remaining = Math.max(MIN_RESUME_MS, room.bidding.turnEndsAt - now);
      room.bidding.pausedRemainingMs = remaining;
      room.pausedEndsAt = now + DISCONNECT_GRACE_MS;
      room.pauseReasonAr = `انقطع اتصال ${seatName} — توقف العداد مؤقتاً`;
      this.clearRoomTimer(room);
      const gen = ++room.timerGen;
      room.timerHandle = setTimeout(() => {
        if (room.timerGen !== gen || room.phase !== 'BIDDING') return;
        this.resumeAfterGraceTimeout(room);
      }, DISCONNECT_GRACE_MS);
    } else if (room.phase === 'ROUND_RESULT' && room.nextRoundEndsAt !== null && room.pausedEndsAt === null) {
      const remaining = Math.max(MIN_RESUME_MS, room.nextRoundEndsAt - now);
      room.resultPausedRemainingMs = remaining;
      room.pausedEndsAt = now + DISCONNECT_GRACE_MS;
      room.pauseReasonAr = `انقطع اتصال ${seatName} — بانتظار عودته`;
      this.clearRoomTimer(room);
      const gen = ++room.timerGen;
      room.timerHandle = setTimeout(() => {
        if (room.timerGen !== gen || room.phase !== 'ROUND_RESULT') return;
        room.pausedEndsAt = null;
        room.pauseReasonAr = null;
        room.resultPausedRemainingMs = null;
        this.advanceFromRoundResult(room);
      }, DISCONNECT_GRACE_MS);
    }
  }

  public handleDisconnect(ws: WebSocket): void {
    const binding = this.socketBindings.get(ws);
    if (!binding) return;
    this.socketBindings.delete(ws);

    const room = this.rooms.get(binding.roomCode);
    if (!room) return;
    const seatObj = room.seats[binding.seat];
    if (!seatObj || seatObj.ws !== ws) return;

    seatObj.ws = null;
    seatObj.connected = false;
    const now = Date.now();
    room.lastActivityAt = now;

    this.pauseRoomForDisconnect(room, seatObj.name, now);
    this.broadcastRoomState(room);
  }

  private resumeAfterGraceTimeout(room: RoomInternal): void {
    room.pausedEndsAt = null;
    room.pauseReasonAr = null;
    if (room.phase === 'BIDDING' && room.bidding) {
      room.bidding.pausedRemainingMs = null;
      this.handleBiddingTimeout(room);
    }
  }

  private maybeResumeOnReconnect(room: RoomInternal): void {
    if (!room.seats[0]?.connected || !room.seats[1]?.connected) return;
    if (room.pausedEndsAt === null) return;

    const now = Date.now();
    room.pausedEndsAt = null;
    room.pauseReasonAr = null;

    if (room.phase === 'BIDDING' && room.bidding) {
      const resumeMs = Math.max(MIN_RESUME_MS, room.bidding.pausedRemainingMs ?? RAISE_TIMER_MS);
      room.bidding.pausedRemainingMs = null;
      room.bidding.timerDurationMs = Math.max(room.bidding.timerDurationMs, resumeMs);
      room.bidding.turnEndsAt = now + resumeMs;
      this.clearRoomTimer(room);
      const gen = ++room.timerGen;
      room.timerHandle = setTimeout(() => {
        if (room.timerGen !== gen || room.phase !== 'BIDDING') return;
        this.handleBiddingTimeout(room);
      }, resumeMs);
    } else if (room.phase === 'ROUND_RESULT') {
      const resumeMs = Math.max(MIN_RESUME_MS, room.resultPausedRemainingMs ?? ROUND_RESULT_AUTO_ADVANCE_MS);
      room.resultPausedRemainingMs = null;
      room.nextRoundEndsAt = now + resumeMs;
      this.clearRoomTimer(room);
      const gen = ++room.timerGen;
      room.timerHandle = setTimeout(() => {
        if (room.timerGen !== gen || room.phase !== 'ROUND_RESULT') return;
        this.advanceFromRoundResult(room);
      }, resumeMs);
    }
  }

  public handleMessage(ws: WebSocket, rawMessage: string, clientIp = 'unknown'): void {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawMessage);
    } catch {
      safeSend(ws, { type: 'ERROR', code: 'BAD_JSON', messageAr: 'صيغة الطلب غير صالحة.' });
      return;
    }

    if (!parsed || typeof parsed !== 'object') {
      safeSend(ws, { type: 'ERROR', code: 'BAD_MSG', messageAr: 'الطلب غير صالح.' });
      return;
    }

    const msg = parsed as ClientToServerMessage;
    if (msg.type === 'PING') {
      if (!this.checkSocketQuota(this.socketPings, ws, MAX_PINGS_PER_SOCKET_WINDOW)) return;
      safeSend(ws, { type: 'PONG', serverNow: Date.now() });
      return;
    }

    if (!this.checkSocketQuota(this.socketMsgs, ws, MAX_MSGS_PER_SOCKET_WINDOW)) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'RATE_LIMITED',
        messageAr: 'أرسلت طلبات كثيرة بسرعة، هدئ اللعب قليلاً.',
      });
      return;
    }

    switch (msg.type) {
      case 'CREATE_ROOM':
        this.createRoom(ws, msg.name, msg.settings, clientIp);
        return;
      case 'JOIN_ROOM':
        this.joinRoom(ws, msg.roomCode, msg.name, clientIp);
        return;
      case 'RECONNECT':
        this.reconnectRoom(ws, msg.roomCode, msg.playerToken, clientIp);
        return;
      case 'START_MATCH':
        this.startMatch(ws);
        return;
      case 'PLACE_BID':
        this.placeBid(ws, msg.amount);
        return;
      case 'FOLD':
        this.foldRound(ws);
        return;
      case 'READY_NEXT':
        this.markReadyNext(ws);
        return;
      case 'REQUEST_REMATCH':
        this.requestRematch(ws);
        return;
      case 'SEND_REACTION':
        this.sendReaction(ws, msg.code);
        return;
      case 'LEAVE_ROOM':
        this.leaveRoom(ws);
        return;
      default:
        safeSend(ws, { type: 'ERROR', code: 'UNKNOWN_TYPE', messageAr: 'أمر غير معروف.' });
    }
  }

  private getBoundRoom(ws: WebSocket): { room: RoomInternal; seat: 0 | 1; seatObj: SeatInternal } | null {
    const binding = this.socketBindings.get(ws);
    if (!binding) {
      safeSend(ws, { type: 'ERROR', code: 'NOT_IN_ROOM', messageAr: 'لست داخل أي غرفة حالياً.' });
      return null;
    }
    const room = this.rooms.get(binding.roomCode);
    if (!room) {
      safeSend(ws, { type: 'ROOM_CLOSED', messageAr: 'انتهت صلاحية الغرفة.' });
      return null;
    }
    const seatObj = room.seats[binding.seat];
    if (!seatObj || seatObj.ws !== ws) {
      safeSend(ws, { type: 'ERROR', code: 'SEAT_MISMATCH', messageAr: 'تم استبدال اتصالك بنافذة أخرى.' });
      return null;
    }
    return { room, seat: binding.seat, seatObj };
  }

  private detachPreviousBinding(ws: WebSocket): void {
    const prev = this.socketBindings.get(ws);
    if (!prev) return;
    const prevRoom = this.rooms.get(prev.roomCode);
    if (prevRoom) {
      if (prevRoom.phase === 'WAITING' && prev.seat === prevRoom.hostSeat) {
        this.clearRoomTimer(prevRoom);
        const other = prevRoom.seats[prev.seat === 0 ? 1 : 0];
        if (other?.ws) {
          this.socketBindings.delete(other.ws);
          safeSend(other.ws, {
            type: 'ROOM_CLOSED',
            messageAr: 'أغلق صاحب الغرفة الغرفة.',
          });
        }
        this.rooms.delete(prevRoom.code);
      } else {
        const seatObj = prevRoom.seats[prev.seat];
        if (seatObj && seatObj.ws === ws) {
          seatObj.ws = null;
          seatObj.connected = false;
          const now = Date.now();
          prevRoom.lastActivityAt = now;
          this.pauseRoomForDisconnect(prevRoom, seatObj.name, now);
          this.broadcastRoomState(prevRoom);
        }
      }
    }
    this.socketBindings.delete(ws);
  }

  private createRoom(ws: WebSocket, rawName: unknown, rawSettings: unknown, clientIp: string): void {
    if (!this.checkIpQuota(this.ipCreates, clientIp, MAX_CREATES_PER_IP)) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'RATE_LIMITED',
        messageAr: 'أنشأت عدداً كبيراً من الغرف، انتظر دقيقة وجرّب مجدداً.',
      });
      return;
    }

    if (this.rooms.size >= MAX_ACTIVE_ROOMS) {
      this.cleanupStaleRooms();
      if (this.rooms.size >= MAX_ACTIVE_ROOMS) {
        safeSend(ws, {
          type: 'ERROR',
          code: 'SERVER_FULL',
          messageAr: 'الخادم مزدحم حالياً، جرّب بعد قليل.',
        });
        return;
      }
    }

    const settings = sanitizeSettings(rawSettings);
    if (!settings) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'INVALID_SETTINGS',
        messageAr: 'إعدادات الغرفة غير صالحة.',
      });
      return;
    }

    this.detachPreviousBinding(ws);

    const code = generateRoomCode(this.rooms);
    const playerToken = generatePlayerToken();
    const hostName = sanitizeName(rawName, 'اللاعب 1');

    const hostSeat: SeatInternal = {
      seat: 0,
      name: hostName,
      tokenHash: hashToken(playerToken),
      ws,
      connected: true,
      budget: settings.initialBudget,
      initialBudget: settings.initialBudget,
      picks: [],
      readyNext: false,
      rematchReady: false,
      lastBidAt: 0,
      lastReactionAt: 0,
    };

    const room: RoomInternal = {
      code,
      hostSeat: 0,
      phase: 'WAITING',
      settings,
      seats: [hostSeat, null],
      plans: [],
      roundIndex: 0,
      bidding: null,
      lastOutcome: null,
      nextRoundEndsAt: null,
      pausedEndsAt: null,
      pauseReasonAr: null,
      resultPausedRemainingMs: null,
      outcomes: [],
      poolNotice: null,
      usedIds: new Set<string>(),
      matchNumber: 0,
      timerHandle: null,
      timerGen: 0,
      lastActivityAt: Date.now(),
    };

    this.rooms.set(code, room);
    this.socketBindings.set(ws, { roomCode: code, seat: 0 });

    safeSend(ws, {
      type: 'ROOM_AUTH',
      roomCode: code,
      seat: 0,
      playerToken,
      snapshot: this.serializeRoom(room),
    });
  }

  private joinRoom(ws: WebSocket, rawCode: unknown, rawName: unknown, clientIp: string): void {
    if (!this.checkIpQuota(this.ipJoins, clientIp, MAX_JOINS_PER_IP)) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'RATE_LIMITED',
        messageAr: 'محاولات دخول كثيرة، انتظر دقيقة وجرّب مجدداً.',
      });
      return;
    }
    const code = sanitizeRoomCode(rawCode);
    if (!code) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'INVALID_CODE',
        messageAr: 'رمز الغرفة يجب أن يتكون من 5 أحرف أو أرقام.',
      });
      return;
    }

    const room = this.rooms.get(code);
    if (!room) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'ROOM_NOT_FOUND',
        messageAr: 'لم يتم العثور على غرفة بهذا الرمز.',
      });
      return;
    }

    if (room.seats[0] && room.seats[1]) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'ROOM_FULL',
        messageAr: 'هذه الغرفة ممتلئة بلاعبَين بالفعل.',
      });
      return;
    }

    if (room.phase !== 'WAITING') {
      safeSend(ws, {
        type: 'ERROR',
        code: 'MATCH_STARTED',
        messageAr: 'المباراة بدأت بالفعل في هذه الغرفة.',
      });
      return;
    }

    this.detachPreviousBinding(ws);

    const openSeat: 0 | 1 = room.seats[0] === null ? 0 : 1;
    const playerToken = generatePlayerToken();
    const guestName = sanitizeName(rawName, openSeat === 0 ? 'اللاعب 1' : 'اللاعب 2');

    const seatObj: SeatInternal = {
      seat: openSeat,
      name: guestName,
      tokenHash: hashToken(playerToken),
      ws,
      connected: true,
      budget: room.settings.initialBudget,
      initialBudget: room.settings.initialBudget,
      picks: [],
      readyNext: false,
      rematchReady: false,
      lastBidAt: 0,
      lastReactionAt: 0,
    };

    room.seats[openSeat] = seatObj;
    room.lastActivityAt = Date.now();
    this.socketBindings.set(ws, { roomCode: code, seat: openSeat });

    safeSend(ws, {
      type: 'ROOM_AUTH',
      roomCode: code,
      seat: openSeat,
      playerToken,
      snapshot: this.serializeRoom(room),
    });

    this.broadcastRoomState(room);
  }

  private reconnectRoom(ws: WebSocket, rawCode: unknown, rawToken: unknown, clientIp: string): void {
    if (!this.checkIpQuota(this.ipReconnects, clientIp, MAX_RECONNECTS_PER_IP)) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'RATE_LIMITED',
        messageAr: 'محاولات إعادة اتصال كثيرة، انتظر قليلاً.',
      });
      return;
    }
    const code = sanitizeRoomCode(rawCode);
    if (!code || typeof rawToken !== 'string' || rawToken.length < 16 || rawToken.length > 100) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'INVALID_RECONNECT',
        messageAr: 'بيانات إعادة الاتصال غير صالحة.',
      });
      return;
    }

    const room = this.rooms.get(code);
    if (!room) {
      safeSend(ws, {
        type: 'ROOM_CLOSED',
        messageAr: 'انتهت صلاحية الغرفة، يمكنك إنشاء غرفة جديدة.',
      });
      return;
    }

    let matchedSeat: SeatInternal | null = null;
    for (const s of room.seats) {
      if (s && tokensEqual(s.tokenHash, rawToken)) {
        matchedSeat = s;
        break;
      }
    }

    if (!matchedSeat) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'TOKEN_REJECTED',
        messageAr: 'تعذر التحقق من مقعدك في هذه الغرفة.',
      });
      return;
    }

    this.detachPreviousBinding(ws);

    if (matchedSeat.ws && matchedSeat.ws !== ws) {
      const oldWs = matchedSeat.ws;
      this.socketBindings.delete(oldWs);
      try {
        oldWs.close(4001, 'Replaced by reconnect');
      } catch {
        // ignore
      }
    }

    matchedSeat.ws = ws;
    matchedSeat.connected = true;
    room.lastActivityAt = Date.now();
    this.socketBindings.set(ws, { roomCode: code, seat: matchedSeat.seat });
    this.maybeResumeOnReconnect(room);

    safeSend(ws, {
      type: 'ROOM_AUTH',
      roomCode: code,
      seat: matchedSeat.seat,
      playerToken: rawToken,
      snapshot: this.serializeRoom(room),
    });

    this.broadcastRoomState(room);
  }

  private startMatch(ws: WebSocket): void {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat } = bound;

    if (seat !== room.hostSeat) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'HOST_ONLY',
        messageAr: 'صاحب الغرفة فقط يمكنه بدء المباراة.',
      });
      return;
    }
    if (room.phase !== 'WAITING') {
      return;
    }
    if (!room.seats[0] || !room.seats[1]) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'NEED_TWO_PLAYERS',
        messageAr: 'انتظر انضمام صديقك قبل بدء المباراة.',
      });
      return;
    }

    this.beginNewMatch(room);
  }

  private beginNewMatch(room: RoomInternal): void {
    const formation = FORMATIONS[room.settings.format];
    const { plans, recycledPositions, expansionReasonAr } = buildRoundPlans(
      formation.slots,
      room.settings.selectedLeagues,
      room.settings.difficulty,
      room.settings.includeRetired,
      room.usedIds
    );

    if (recycledPositions.length > 0) {
      const recycledSet = new Set(recycledPositions);
      for (const p of ALL_PLAYERS) {
        if (recycledSet.has(p.position)) room.usedIds.delete(p.id);
      }
    }
    for (const plan of plans) {
      room.usedIds.add(plan.auctionPlayer.id);
      room.usedIds.add(plan.altPlayer.id);
    }

    room.plans = plans;
    room.roundIndex = 0;
    room.outcomes = [];
    room.lastOutcome = null;
    room.nextRoundEndsAt = null;
    room.matchNumber += 1;
    room.poolNotice = expansionReasonAr;

    for (const s of room.seats) {
      if (!s) continue;
      s.budget = room.settings.initialBudget;
      s.initialBudget = room.settings.initialBudget;
      s.picks = [];
      s.readyNext = false;
      s.rematchReady = false;
    }

    this.startBiddingRound(room, 0);
  }

  private startBiddingRound(room: RoomInternal, roundIndex: number): void {
    this.clearRoomTimer(room);
    const now = Date.now();
    room.phase = 'BIDDING';
    room.roundIndex = roundIndex;
    room.lastOutcome = null;
    room.nextRoundEndsAt = null;
    room.pausedEndsAt = null;
    room.pauseReasonAr = null;
    room.resultPausedRemainingMs = null;
    room.lastActivityAt = now;
    room.bidding = {
      currentBid: 0,
      highBidder: null,
      raisesCount: 0,
      passed: [false, false],
      turnEndsAt: now + OPENING_TIMER_MS,
      timerDurationMs: OPENING_TIMER_MS,
      pausedRemainingMs: null,
    };

    if (room.seats[0]) room.seats[0].readyNext = false;
    if (room.seats[1]) room.seats[1].readyNext = false;

    const gen = ++room.timerGen;
    room.timerHandle = setTimeout(() => {
      if (room.timerGen !== gen || room.phase !== 'BIDDING') return;
      this.handleBiddingTimeout(room);
    }, OPENING_TIMER_MS);

    this.broadcastRoomState(room);
  }

  private placeBid(ws: WebSocket, rawAmount: unknown): void {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat, seatObj } = bound;

    if (room.phase !== 'BIDDING' || !room.bidding) {
      return;
    }
    if (room.pausedEndsAt !== null) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'PAUSED_DISCONNECT',
        messageAr: 'العداد متوقف مؤقتاً بانتظار عودة الخصم.',
      });
      return;
    }

    const now = Date.now();
    if (now - seatObj.lastBidAt < BID_RATE_LIMIT_MS) {
      return;
    }

    const amount = Number(rawAmount);
    if (!Number.isFinite(amount) || !Number.isSafeInteger(amount) || amount < 1 || amount > 500) {
      safeSend(ws, { type: 'ERROR', code: 'INVALID_BID', messageAr: 'مبلغ المزايدة غير صالح.' });
      return;
    }

    if (room.bidding.highBidder === seat) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'ALREADY_HIGH_BIDDER',
        messageAr: 'أنت صاحب أعلى مزايدة حالياً.',
      });
      return;
    }

    if (room.bidding.passed[seat]) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'ALREADY_FOLDED',
        messageAr: 'لقد انسحبت من هذه الجولة.',
      });
      return;
    }

    if (amount <= room.bidding.currentBid) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'BID_TOO_LOW',
        messageAr: 'يجب أن يكون مبلغك أعلى من المزايدة الحالية.',
      });
      return;
    }

    if (amount > seatObj.budget) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'INSUFFICIENT_BUDGET',
        messageAr: `رصيدك المتبقي (${seatObj.budget}M) لا يكفي لهذا العرض.`,
      });
      return;
    }

    seatObj.lastBidAt = now;
    room.lastActivityAt = now;
    room.bidding.currentBid = amount;
    room.bidding.highBidder = seat;
    room.bidding.raisesCount += 1;

    // If the opponent had already passed before any bid was placed, this opening bid wins immediately!
    const otherSeat: 0 | 1 = seat === 0 ? 1 : 0;
    if (room.bidding.passed[otherSeat]) {
      this.settleRound(room, seat, amount, 'fold');
      return;
    }

    const nextDuration =
      room.bidding.raisesCount >= FAST_RAISE_THRESHOLD ? FAST_RAISE_TIMER_MS : RAISE_TIMER_MS;
    room.bidding.timerDurationMs = nextDuration;
    room.bidding.turnEndsAt = now + nextDuration;

    this.clearRoomTimer(room);
    const gen = ++room.timerGen;
    room.timerHandle = setTimeout(() => {
      if (room.timerGen !== gen || room.phase !== 'BIDDING') return;
      this.handleBiddingTimeout(room);
    }, nextDuration);

    this.broadcastRoomState(room);
  }

  private foldRound(ws: WebSocket): void {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat } = bound;
    if (room.phase !== 'BIDDING' || !room.bidding) return;
    if (room.pausedEndsAt !== null) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'PAUSED_DISCONNECT',
        messageAr: 'العداد متوقف مؤقتاً بانتظار عودة الخصم.',
      });
      return;
    }
    if (room.bidding.highBidder === seat) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'CANNOT_FOLD_HIGH',
        messageAr: 'لا يمكنك الانسحاب وأنت صاحب أعلى عرض.',
      });
      return;
    }
    if (room.bidding.passed[seat]) return;

    const otherSeat: 0 | 1 = seat === 0 ? 1 : 0;
    room.lastActivityAt = Date.now();
    room.bidding.passed[seat] = true;

    // Folding before any bid immediately awards the star to the opponent for 0M (no limbo trap!)
    if (room.bidding.highBidder === null) {
      this.settleRound(room, otherSeat, 0, 'fold');
      return;
    }

    // Opponent already placed a bid → instant sale to opponent!
    if (room.bidding.highBidder === otherSeat) {
      this.settleRound(room, otherSeat, room.bidding.currentBid, 'fold');
      return;
    }
  }

  private handleBiddingTimeout(room: RoomInternal): void {
    if (room.phase !== 'BIDDING' || !room.bidding) return;

    if (room.bidding.highBidder !== null) {
      this.settleRound(room, room.bidding.highBidder, room.bidding.currentBid, 'timeout');
      return;
    }

    // Nobody bid before clock ran out: if one player passed, give the other player the star at 0M
    if (room.bidding.passed[0] && !room.bidding.passed[1]) {
      this.settleRound(room, 1, 0, 'timeout');
      return;
    }
    if (room.bidding.passed[1] && !room.bidding.passed[0]) {
      this.settleRound(room, 0, 0, 'timeout');
      return;
    }

    const winner: 0 | 1 = (room.roundIndex % 2) as 0 | 1;
    this.settleRound(room, winner, 0, 'all_passed_fallback');
  }

  private settleRound(
    room: RoomInternal,
    winnerIndex: 0 | 1,
    winningPrice: number,
    reason: OnlineOutcomeReason
  ): void {
    if (room.phase !== 'BIDDING') return;
    this.clearRoomTimer(room);
    const plan = room.plans[room.roundIndex];
    if (!plan || !room.seats[0] || !room.seats[1]) return;

    const safePrice = Math.max(0, Math.min(winningPrice, room.seats[winnerIndex]!.budget));

    const outcome: OnlineSettledOutcome = {
      roundIndex: room.roundIndex,
      slot: plan.slot,
      auctionPlayer: plan.auctionPlayer,
      altPlayer: plan.altPlayer,
      winnerIndex,
      winningPrice: safePrice,
      reason,
    };

    const applyPick = (seatObj: SeatInternal, isWinner: boolean) => {
      const player = isWinner ? plan.auctionPlayer : plan.altPlayer;
      const price = isWinner ? safePrice : 0;
      seatObj.budget = Math.max(0, seatObj.budget - price);
      seatObj.picks.push({
        slotIndex: plan.slot.index,
        slotLabelAr: plan.slot.labelAr,
        position: plan.slot.position,
        player,
        price,
        isFree: !isWinner || price === 0,
      });
      seatObj.readyNext = false;
    };

    applyPick(room.seats[0], winnerIndex === 0);
    applyPick(room.seats[1], winnerIndex === 1);

    room.outcomes.push(outcome);
    room.lastOutcome = outcome;
    room.bidding = null;
    room.pausedEndsAt = null;
    room.pauseReasonAr = null;
    room.resultPausedRemainingMs = null;
    room.phase = 'ROUND_RESULT';
    room.lastActivityAt = Date.now();
    room.nextRoundEndsAt = Date.now() + ROUND_RESULT_AUTO_ADVANCE_MS;

    const gen = ++room.timerGen;
    room.timerHandle = setTimeout(() => {
      if (room.timerGen !== gen || room.phase !== 'ROUND_RESULT') return;
      this.advanceFromRoundResult(room);
    }, ROUND_RESULT_AUTO_ADVANCE_MS);

    this.broadcastRoomState(room);
  }

  private markReadyNext(ws: WebSocket): void {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seatObj } = bound;
    if (room.phase !== 'ROUND_RESULT') return;
    if (room.pausedEndsAt !== null) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'PAUSED_DISCONNECT',
        messageAr: 'العداد متوقف مؤقتاً بانتظار عودة الخصم.',
      });
      return;
    }

    seatObj.readyNext = true;
    room.lastActivityAt = Date.now();

    if (room.seats[0]?.readyNext && room.seats[1]?.readyNext) {
      this.advanceFromRoundResult(room);
      return;
    }

    this.broadcastRoomState(room);
  }

  private advanceFromRoundResult(room: RoomInternal): void {
    this.clearRoomTimer(room);
    if (room.roundIndex + 1 < room.plans.length) {
      this.startBiddingRound(room, room.roundIndex + 1);
      return;
    }

    room.phase = 'FINISHED';
    room.nextRoundEndsAt = null;
    room.bidding = null;
    room.lastActivityAt = Date.now();
    if (room.seats[0]) room.seats[0].rematchReady = false;
    if (room.seats[1]) room.seats[1].rematchReady = false;
    this.broadcastRoomState(room);
  }

  private requestRematch(ws: WebSocket): void {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seatObj } = bound;
    if (room.phase !== 'FINISHED') return;
    if (!room.seats[0] || !room.seats[1]) {
      safeSend(ws, {
        type: 'ERROR',
        code: 'NEED_TWO_PLAYERS',
        messageAr: 'الخصم غادر الغرفة، افتح غرفة جديدة للعب.',
      });
      return;
    }

    seatObj.rematchReady = true;
    room.lastActivityAt = Date.now();

    if (room.seats[0].rematchReady && room.seats[1].rematchReady) {
      this.beginNewMatch(room);
      return;
    }

    this.broadcastRoomState(room);
  }

  private sendReaction(ws: WebSocket, rawCode: unknown): void {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat, seatObj } = bound;

    if (!VALID_REACTIONS.has(rawCode as OnlineReactionCode)) return;
    const now = Date.now();
    if (now - seatObj.lastReactionAt < REACTION_RATE_LIMIT_MS) return;

    seatObj.lastReactionAt = now;
    room.lastActivityAt = now;

    const payload: ServerToClientMessage = {
      type: 'REACTION',
      reaction: {
        id: `${now}-${seat}-${crypto.randomInt(1000, 9999)}`,
        seat,
        senderName: seatObj.name,
        code: rawCode as OnlineReactionCode,
        timestamp: now,
      },
    };

    for (const s of room.seats) {
      if (s?.ws) safeSend(s.ws, payload);
    }
  }

  private leaveRoom(ws: WebSocket): void {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat, seatObj } = bound;
    const otherSeat: 0 | 1 = seat === 0 ? 1 : 0;

    this.socketBindings.delete(ws);

    if (room.phase === 'WAITING' && seat !== room.hostSeat) {
      room.seats[seat] = null;
      room.lastActivityAt = Date.now();
      this.broadcastRoomState(room);
      return;
    }

    if (room.phase === 'WAITING' && seat === room.hostSeat) {
      this.clearRoomTimer(room);
      const other = room.seats[otherSeat];
      if (other?.ws) {
        this.socketBindings.delete(other.ws);
        safeSend(other.ws, {
          type: 'ROOM_CLOSED',
          messageAr: 'أغلق صاحب الغرفة الغرفة.',
        });
      }
      this.rooms.delete(room.code);
      return;
    }

    // Leaving after match finished frees the seat so opponent sees rematch is unavailable immediately
    if (room.phase === 'FINISHED') {
      room.seats[seat] = null;
      room.lastActivityAt = Date.now();
      if (!room.seats[otherSeat]) {
        this.clearRoomTimer(room);
        this.rooms.delete(room.code);
        return;
      }
      room.seats[otherSeat]!.rematchReady = false;
      this.broadcastRoomState(room);
      return;
    }

    // Leaving intentionally mid-match ends the room cleanly and informs the opponent
    this.clearRoomTimer(room);
    const other = room.seats[otherSeat];
    if (other?.ws) {
      this.socketBindings.delete(other.ws);
      safeSend(other.ws, {
        type: 'ROOM_CLOSED',
        messageAr: `غادر ${seatObj.name} المباراة، انتهت الغرفة.`,
      });
    }
    this.rooms.delete(room.code);
  }

  private clearRoomTimer(room: RoomInternal): void {
    room.timerGen += 1;
    if (room.timerHandle) {
      clearTimeout(room.timerHandle);
      room.timerHandle = null;
    }
  }

  private cleanupStaleRooms(): void {
    const now = Date.now();
    for (const [code, room] of this.rooms.entries()) {
      const bothDisconnected =
        (!room.seats[0] || !room.seats[0].connected) &&
        (!room.seats[1] || !room.seats[1].connected);
      const age = now - room.lastActivityAt;
      if (age > STALE_ROOM_MS || (bothDisconnected && age > 5 * 60 * 1000)) {
        this.clearRoomTimer(room);
        this.rooms.delete(code);
      }
    }
    for (const [ip, list] of this.ipCreates.entries()) {
      const kept = list.filter((ts) => now - ts < IP_WINDOW_MS);
      if (kept.length === 0) this.ipCreates.delete(ip);
      else this.ipCreates.set(ip, kept);
    }
    for (const [ip, list] of this.ipJoins.entries()) {
      const kept = list.filter((ts) => now - ts < IP_WINDOW_MS);
      if (kept.length === 0) this.ipJoins.delete(ip);
      else this.ipJoins.set(ip, kept);
    }
    for (const [ip, list] of this.ipReconnects.entries()) {
      const kept = list.filter((ts) => now - ts < IP_WINDOW_MS);
      if (kept.length === 0) this.ipReconnects.delete(ip);
      else this.ipReconnects.set(ip, kept);
    }
  }

  private serializeSeat(s: SeatInternal | null): OnlineSeatSummary | null {
    if (!s) return null;
    return {
      seat: s.seat,
      name: s.name,
      connected: s.connected,
      budget: s.budget,
      initialBudget: s.initialBudget,
      picks: s.picks,
      readyNext: s.readyNext,
      rematchReady: s.rematchReady,
    };
  }

  private serializeRoom(room: RoomInternal): OnlineRoomSnapshot {
    const activePlan = room.phase === 'BIDDING' ? room.plans[room.roundIndex] : null;
    return {
      roomCode: room.code,
      hostSeat: room.hostSeat,
      phase: room.phase,
      settings: room.settings,
      seats: [this.serializeSeat(room.seats[0]), this.serializeSeat(room.seats[1])],
      roundIndex: room.roundIndex,
      totalRounds: room.plans.length,
      currentRound: activePlan
        ? {
            roundIndex: room.roundIndex,
            totalRounds: room.plans.length,
            slot: activePlan.slot,
            noBidWinnerSeat: (room.roundIndex % 2) as 0 | 1,
            // CRITICAL: altPlayer is deliberately withheld until the server settles the round
            auctionPlayer: activePlan.auctionPlayer,
          }
        : null,
      bidding: room.bidding
        ? {
            currentBid: room.bidding.currentBid,
            highBidder: room.bidding.highBidder,
            raisesCount: room.bidding.raisesCount,
            passed: [...room.bidding.passed] as [boolean, boolean],
            turnEndsAt: room.bidding.turnEndsAt,
            timerDurationMs: room.bidding.timerDurationMs,
            pausedRemainingMs: room.bidding.pausedRemainingMs,
          }
        : null,
      lastOutcome: room.lastOutcome,
      nextRoundEndsAt: room.nextRoundEndsAt,
      pausedEndsAt: room.pausedEndsAt,
      pauseReasonAr: room.pauseReasonAr,
      outcomes: room.outcomes,
      poolNotice: room.poolNotice,
      serverNow: Date.now(),
      matchNumber: room.matchNumber,
    };
  }

  private broadcastRoomState(room: RoomInternal): void {
    const payload: ServerToClientMessage = {
      type: 'ROOM_STATE',
      snapshot: this.serializeRoom(room),
    };
    for (const s of room.seats) {
      if (s?.ws) safeSend(s.ws, payload);
    }
  }
}
