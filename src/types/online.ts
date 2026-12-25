import type {
  DifficultyMode,
  FormatMode,
  FormationSlot,
  LeagueFilter,
  Player,
  PlayerSide,
  RoundOutcome,
} from './game';

export type OnlinePhase = 'WAITING' | 'BIDDING' | 'ROUND_RESULT' | 'FINISHED';

export type OnlineReactionCode =
  | 'fire'
  | 'shock'
  | 'money'
  | 'laugh'
  | 'clap'
  | 'hurry'
  | 'leave_it'
  | 'cant_afford'
  | 'broke'
  | 'steal'
  | 'regret';

export const ONLINE_REACTIONS: ReadonlyArray<{
  code: OnlineReactionCode;
  label: string;
}> = [
  { code: 'leave_it', label: 'خليه إلك' },
  { code: 'cant_afford', label: 'ما بتقدر عليه' },
  { code: 'broke', label: 'خلصت مصاريك؟' },
  { code: 'steal', label: 'صفقة العمر' },
  { code: 'regret', label: 'رح تندم' },
  { code: 'money', label: 'غالي!' },
  { code: 'hurry', label: 'يلا!' },
  { code: 'fire', label: 'نار' },
  { code: 'shock', label: 'واو' },
  { code: 'clap', label: 'مبروك' },
  { code: 'laugh', label: 'هههه' },
];

export type OnlineOutcomeReason = 'fold' | 'timeout' | 'both_passed' | 'all_passed_fallback';

export interface OnlineRoomSettings {
  format: FormatMode;
  difficulty: DifficultyMode;
  includeRetired: boolean;
  initialBudget: number;
  selectedLeagues: LeagueFilter[];
}

export interface OnlineSeatSummary {
  seat: 0 | 1;
  name: string;
  connected: boolean;
  budget: number;
  initialBudget: number;
  picks: PlayerSide['picks'];
  readyNext: boolean;
  rematchReady: boolean;
}

export interface OnlineBiddingState {
  currentBid: number;
  highBidder: 0 | 1 | null;
  raisesCount: number;
  passed: [boolean, boolean];
  turnEndsAt: number;
  timerDurationMs: number;
  pausedRemainingMs: number | null;
}

export interface OnlineActiveRound {
  roundIndex: number;
  totalRounds: number;
  slot: FormationSlot;
  auctionPlayer: Player;
  noBidWinnerSeat: 0 | 1;
  // NOTE: altPlayer is intentionally NEVER included here until the server settles the round.
}

export interface OnlineSettledOutcome extends RoundOutcome {
  reason: OnlineOutcomeReason;
}

export interface OnlineRoomSnapshot {
  roomCode: string;
  hostSeat: 0 | 1;
  phase: OnlinePhase;
  settings: OnlineRoomSettings;
  seats: [OnlineSeatSummary | null, OnlineSeatSummary | null];
  roundIndex: number;
  totalRounds: number;
  currentRound: OnlineActiveRound | null;
  bidding: OnlineBiddingState | null;
  lastOutcome: OnlineSettledOutcome | null;
  nextRoundEndsAt: number | null;
  pausedEndsAt: number | null;
  pauseReasonAr: string | null;
  outcomes: OnlineSettledOutcome[];
  poolNotice: string | null;
  serverNow: number;
  matchNumber: number;
}

export interface OnlineReactionEvent {
  id: string;
  seat: 0 | 1;
  senderName: string;
  code: OnlineReactionCode;
  timestamp: number;
}

export type ClientToServerMessage =
  | { type: 'CREATE_ROOM'; name: string; settings: OnlineRoomSettings }
  | { type: 'JOIN_ROOM'; roomCode: string; name: string }
  | { type: 'RECONNECT'; roomCode: string; playerToken: string }
  | { type: 'START_MATCH' }
  | { type: 'PLACE_BID'; amount: number }
  | { type: 'FOLD' }
  | { type: 'READY_NEXT' }
  | { type: 'REQUEST_REMATCH' }
  | { type: 'SEND_REACTION'; code: OnlineReactionCode }
  | { type: 'LEAVE_ROOM' }
  | { type: 'PING' };

export type ServerToClientMessage =
  | {
      type: 'ROOM_AUTH';
      roomCode: string;
      seat: 0 | 1;
      playerToken: string;
      snapshot: OnlineRoomSnapshot;
    }
  | { type: 'ROOM_STATE'; snapshot: OnlineRoomSnapshot }
  | { type: 'REACTION'; reaction: OnlineReactionEvent }
  | { type: 'ERROR'; code: string; messageAr: string }
  | { type: 'ROOM_CLOSED'; messageAr: string }
  | { type: 'PONG'; serverNow: number };
