import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, LogOut, RotateCcw } from 'lucide-react';
import type { MatchConfig, PlayerSide } from '../types/game';
import type {
  ClientToServerMessage,
  OnlineReactionCode,
  OnlineReactionEvent,
  OnlineRoomSettings,
  OnlineRoomSnapshot,
  ServerToClientMessage,
} from '../types/online';
import { prefetchPlayerPhotos } from '../utils/photoService';
import { sfx } from '../utils/sound';
import { OnlineArenaScreen } from './OnlineArenaScreen';
import { OnlineLobbyScreen } from './OnlineLobbyScreen';
import { SummaryScreen } from './SummaryScreen';

const SEAT_STORAGE_KEY = 'malabi_online_seat_v1';
const PONG_WATCHDOG_MS = 3_000;

interface SavedSeatAuth {
  roomCode: string;
  playerToken: string;
}

function saveSeatAuth(auth: SavedSeatAuth): void {
  try {
    sessionStorage.setItem(SEAT_STORAGE_KEY, JSON.stringify(auth));
  } catch {
    // Ignore storage restriction
  }
}

function loadSeatAuth(): SavedSeatAuth | null {
  try {
    const raw = sessionStorage.getItem(SEAT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedSeatAuth>;
    if (
      parsed &&
      typeof parsed.roomCode === 'string' &&
      /^[A-Z0-9]{5}$/.test(parsed.roomCode) &&
      typeof parsed.playerToken === 'string' &&
      parsed.playerToken.length >= 16
    ) {
      return { roomCode: parsed.roomCode, playerToken: parsed.playerToken };
    }
    return null;
  } catch {
    return null;
  }
}

function clearSeatAuth(): void {
  try {
    sessionStorage.removeItem(SEAT_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export interface OnlineHeaderMeta {
  active: boolean;
  roomCode: string;
  roundIndex: number;
  totalRounds: number;
  p1: PlayerSide;
  p2: PlayerSide;
  format: MatchConfig['format'];
  oppConnected: boolean;
}

export interface AutoCreateRoomRequest {
  id: number;
  name: string;
  settings: OnlineRoomSettings;
}

interface OnlineRoomFlowProps {
  lastConfig: MatchConfig | null;
  initialRoomCode: string;
  soundEnabled: boolean;
  autoCreateRequest?: AutoCreateRoomRequest | null;
  onAutoCreateConsumed?: () => void;
  leaveRef?: { current: (() => void) | null };
  onHeaderMetaChange: (meta: OnlineHeaderMeta | null) => void;
  onExitToOffline: () => void;
}

type ConnectionStatus = 'idle' | 'connecting' | 'open' | 'reconnecting' | 'error';

function buildWsUrl(): string {
  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${window.location.host}/ws/rooms`;
}

export function OnlineRoomFlow({
  lastConfig,
  initialRoomCode,
  soundEnabled,
  autoCreateRequest = null,
  onAutoCreateConsumed,
  leaveRef,
  onHeaderMetaChange,
  onExitToOffline,
}: OnlineRoomFlowProps) {
  const [status, setStatus] = useState<ConnectionStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<OnlineRoomSnapshot | null>(null);
  const [mySeat, setMySeat] = useState<0 | 1 | null>(null);
  const [serverOffsetMs, setServerOffsetMs] = useState(0);
  const [recentReactions, setRecentReactions] = useState<OnlineReactionEvent[]>([]);
  const [muteOppReactions, setMuteOppReactions] = useState(false);
  const [lastKnownNames, setLastKnownNames] = useState<[string, string]>(['اللاعب 1', 'اللاعب 2']);

  const wsRef = useRef<WebSocket | null>(null);
  const authRef = useRef<SavedSeatAuth | null>(null);
  const pendingActionRef = useRef<ClientToServerMessage | null>(null);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pongWatchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const challengeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reactionTimersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const isMountedRef = useRef(true);
  const reconnectAttemptRef = useRef(0);
  const intentionalCloseRef = useRef(false);
  const prevPhaseRef = useRef<string | null>(null);
  const prevRoundRef = useRef<number>(-1);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  const mySeatRef = useRef<0 | 1 | null>(mySeat);
  mySeatRef.current = mySeat;
  const muteOppReactionsRef = useRef(muteOppReactions);
  muteOppReactionsRef.current = muteOppReactions;
  const lastBidRef = useRef<number>(0);
  const handledAutoCreateIdRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (reconnectTimerRef.current) {
      clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
    }
    if (pongWatchdogRef.current) {
      clearTimeout(pongWatchdogRef.current);
      pongWatchdogRef.current = null;
    }
    if (errorTimerRef.current) {
      clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
    if (challengeTimerRef.current) {
      clearTimeout(challengeTimerRef.current);
      challengeTimerRef.current = null;
    }
    for (const tid of reactionTimersRef.current) {
      clearTimeout(tid);
    }
    reactionTimersRef.current.clear();
  };

  const closeSocket = useCallback((intentional: boolean) => {
    intentionalCloseRef.current = intentional;
    clearTimers();
    const ws = wsRef.current;
    wsRef.current = null;
    if (ws) {
      try {
        ws.close();
      } catch {
        // ignore
      }
    }
  }, []);

  const sendMsg = useCallback((msg: ClientToServerMessage) => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(msg));
      return true;
    }
    return false;
  }, []);

  const handleServerMessage = useCallback((msg: ServerToClientMessage) => {
    if (msg.type === 'PONG') {
      if (pongWatchdogRef.current) {
        clearTimeout(pongWatchdogRef.current);
        pongWatchdogRef.current = null;
      }
      setServerOffsetMs(msg.serverNow - Date.now());
      return;
    }

    if (msg.type === 'ERROR') {
      if (msg.code === 'TOKEN_REJECTED' || msg.code === 'INVALID_RECONNECT') {
        authRef.current = null;
        clearSeatAuth();
        setSnapshot(null);
        setMySeat(null);
        closeSocket(true);
      }
      setErrorMsg(msg.messageAr);
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      errorTimerRef.current = setTimeout(() => {
        errorTimerRef.current = null;
        if (!isMountedRef.current) return;
        setErrorMsg((curr) => (curr === msg.messageAr ? null : curr));
      }, 3600);
      return;
    }

    if (msg.type === 'ROOM_CLOSED') {
      authRef.current = null;
      clearSeatAuth();
      setSnapshot(null);
      setMySeat(null);
      setErrorMsg(msg.messageAr);
      setStatus('idle');
      closeSocket(true);
      return;
    }

    if (msg.type === 'REACTION') {
      const ev = msg.reaction;
      if (muteOppReactionsRef.current && ev.seat !== mySeatRef.current) {
        return;
      }
      setRecentReactions((prev) => [...prev.slice(-4), ev]);
      sfx.tap(soundEnabledRef.current);
      const tid = setTimeout(() => {
        reactionTimersRef.current.delete(tid);
        if (!isMountedRef.current) return;
        setRecentReactions((prev) => prev.filter((item) => item.id !== ev.id));
      }, 3000);
      reactionTimersRef.current.add(tid);
      return;
    }

    if (msg.type === 'ROOM_AUTH' || msg.type === 'ROOM_STATE') {
      const nextSnap = msg.snapshot;
      if (msg.type === 'ROOM_AUTH') {
        const nextAuth: SavedSeatAuth = {
          roomCode: msg.roomCode,
          playerToken: msg.playerToken,
        };
        authRef.current = nextAuth;
        saveSeatAuth(nextAuth);
        setMySeat(msg.seat);
        setErrorMsg(null);
      }

      if (nextSnap.seats[0] || nextSnap.seats[1]) {
        setLastKnownNames((prev) => [
          nextSnap.seats[0]?.name || prev[0],
          nextSnap.seats[1]?.name || prev[1],
        ]);
      }

      setServerOffsetMs(nextSnap.serverNow - Date.now());
      setSnapshot(nextSnap);

      if (nextSnap.currentRound?.auctionPlayer) {
        prefetchPlayerPhotos([nextSnap.currentRound.auctionPlayer]).catch(() => {});
      }
      if (nextSnap.lastOutcome) {
        prefetchPlayerPhotos([nextSnap.lastOutcome.auctionPlayer, nextSnap.lastOutcome.altPlayer]).catch(() => {});
      }

      const prevPhase = prevPhaseRef.current;
      const prevRound = prevRoundRef.current;
      if (nextSnap.phase === 'BIDDING' && (prevPhase !== 'BIDDING' || prevRound !== nextSnap.roundIndex)) {
        lastBidRef.current = 0;
        sfx.reveal(soundEnabledRef.current);
      } else if (
        nextSnap.phase === 'BIDDING' &&
        nextSnap.bidding &&
        nextSnap.bidding.currentBid > lastBidRef.current
      ) {
        lastBidRef.current = nextSnap.bidding.currentBid;
        sfx.tap(soundEnabledRef.current);
      } else if (nextSnap.phase === 'ROUND_RESULT' && prevPhase === 'BIDDING') {
        sfx.sold(soundEnabledRef.current);
      } else if (nextSnap.phase === 'FINISHED' && prevPhase !== 'FINISHED') {
        sfx.victory(soundEnabledRef.current);
      }
      prevPhaseRef.current = nextSnap.phase;
      prevRoundRef.current = nextSnap.roundIndex;
    }
  }, [closeSocket]);

  const openSocket = useCallback(
    (initialMsg?: ClientToServerMessage) => {
      if (initialMsg) {
        pendingActionRef.current = initialMsg;
      }

      const existing = wsRef.current;
      if (existing && (existing.readyState === WebSocket.OPEN || existing.readyState === WebSocket.CONNECTING)) {
        if (existing.readyState === WebSocket.OPEN && pendingActionRef.current) {
          existing.send(JSON.stringify(pendingActionRef.current));
          pendingActionRef.current = null;
        }
        return;
      }

      intentionalCloseRef.current = false;
      setStatus(authRef.current ? 'reconnecting' : 'connecting');

      const ws = new WebSocket(buildWsUrl());
      wsRef.current = ws;

      ws.onopen = () => {
        reconnectAttemptRef.current = 0;
        setStatus('open');
        if (pendingActionRef.current) {
          ws.send(JSON.stringify(pendingActionRef.current));
          pendingActionRef.current = null;
        } else if (authRef.current) {
          ws.send(
            JSON.stringify({
              type: 'RECONNECT',
              roomCode: authRef.current.roomCode,
              playerToken: authRef.current.playerToken,
            } satisfies ClientToServerMessage)
          );
        }
      };

      ws.onmessage = (event) => {
        if (typeof event.data !== 'string') return;
        try {
          const parsed = JSON.parse(event.data) as ServerToClientMessage;
          handleServerMessage(parsed);
        } catch {
          // ignore malformed payload
        }
      };

      ws.onerror = () => {
        if (!authRef.current) {
          setStatus('error');
          setErrorMsg('تعذر الاتصال بخادم الغرف. تأكد من الإنترنت وحاول مجدداً.');
        }
      };

      ws.onclose = () => {
        if (wsRef.current === ws) wsRef.current = null;
        if (pongWatchdogRef.current) {
          clearTimeout(pongWatchdogRef.current);
          pongWatchdogRef.current = null;
        }
        if (intentionalCloseRef.current) return;

        if (authRef.current) {
          setStatus('reconnecting');
          const delays = [700, 1400, 2500, 4000];
          const delay = delays[Math.min(reconnectAttemptRef.current, delays.length - 1)];
          reconnectAttemptRef.current += 1;
          if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
          reconnectTimerRef.current = setTimeout(() => {
            openSocket();
          }, delay);
        } else {
          setStatus('idle');
        }
      };
    },
    [handleServerMessage]
  );

  // Auto-reconnect on full page refresh using sessionStorage seat token
  useEffect(() => {
    if (autoCreateRequest) return;
    const saved = loadSeatAuth();
    if (!saved) return;
    // If user clicked a DIFFERENT room invite link (?room=OTHER), clear old seat token
    if (initialRoomCode && initialRoomCode !== saved.roomCode) {
      clearSeatAuth();
      return;
    }
    authRef.current = saved;
    openSocket();
    // Run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Periodic heartbeat keeps mobile carrier NAT alive & syncs clock
  useEffect(() => {
    const id = setInterval(() => {
      const ws = wsRef.current;
      if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'PING' } satisfies ClientToServerMessage));
      }
    }, 15_000);
    return () => clearInterval(id);
  }, []);

  // Half-open socket detection when returning from WhatsApp / phone wake-up
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState !== 'visible' || !authRef.current) return;
      const ws = wsRef.current;
      if (!ws || ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING) {
        openSocket();
        return;
      }
      if (ws.readyState === WebSocket.OPEN) {
        if (pongWatchdogRef.current) clearTimeout(pongWatchdogRef.current);
        try {
          ws.send(JSON.stringify({ type: 'PING' } satisfies ClientToServerMessage));
        } catch {
          closeSocket(false);
          openSocket();
          return;
        }
        pongWatchdogRef.current = setTimeout(() => {
          pongWatchdogRef.current = null;
          if (wsRef.current === ws) {
            setStatus('reconnecting');
            try {
              ws.close();
            } catch {
              // ignore
            }
          }
        }, PONG_WATCHDOG_MS);
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [openSocket, closeSocket]);

  // Cleanup on unmount
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      closeSocket(true);
      onHeaderMetaChange(null);
    };
  }, [closeSocket, onHeaderMetaChange]);

  // Mirror live room budgets & players into App sticky top bar
  useEffect(() => {
    if (
      snapshot &&
      mySeat !== null &&
      snapshot.seats[0] &&
      snapshot.seats[1] &&
      (snapshot.phase === 'BIDDING' || snapshot.phase === 'ROUND_RESULT')
    ) {
      const s0 = snapshot.seats[0];
      const s1 = snapshot.seats[1];
      const other = mySeat === 0 ? s1 : s0;
      onHeaderMetaChange({
        active: true,
        roomCode: snapshot.roomCode,
        roundIndex: snapshot.roundIndex,
        totalRounds: snapshot.totalRounds,
        format: snapshot.settings.format,
        oppConnected: other.connected,
        p1: { name: s0.name, budget: s0.budget, initialBudget: s0.initialBudget, picks: s0.picks },
        p2: { name: s1.name, budget: s1.budget, initialBudget: s1.initialBudget, picks: s1.picks },
      });
    } else {
      onHeaderMetaChange(null);
    }
  }, [snapshot, mySeat, onHeaderMetaChange]);

  const handleCreateRoom = useCallback(
    (name: string, settings: OnlineRoomSettings) => {
      setErrorMsg(null);
      authRef.current = null;
      clearSeatAuth();
      openSocket({ type: 'CREATE_ROOM', name, settings });
    },
    [openSocket]
  );

  // Immediately create a room when user taps "تحدّى صاحبك" from offline SummaryScreen
  useEffect(() => {
    if (!autoCreateRequest) return;
    if (handledAutoCreateIdRef.current === autoCreateRequest.id) return;
    handledAutoCreateIdRef.current = autoCreateRequest.id;
    handleCreateRoom(autoCreateRequest.name, autoCreateRequest.settings);
    onAutoCreateConsumed?.();
  }, [autoCreateRequest, handleCreateRoom, onAutoCreateConsumed]);

  const handleJoinRoom = (roomCode: string, name: string) => {
    setErrorMsg(null);
    authRef.current = null;
    clearSeatAuth();
    openSocket({ type: 'JOIN_ROOM', roomCode, name });
  };

  const handleLeaveRoom = useCallback(() => {
    sendMsg({ type: 'LEAVE_ROOM' });
    authRef.current = null;
    clearSeatAuth();
    setSnapshot(null);
    setMySeat(null);
    setErrorMsg(null);
    setStatus('idle');
    setRecentReactions([]);
    prevPhaseRef.current = null;
    prevRoundRef.current = -1;
    closeSocket(true);
  }, [sendMsg, closeSocket]);

  useEffect(() => {
    if (!leaveRef) return;
    leaveRef.current = handleLeaveRoom;
    return () => {
      if (leaveRef.current === handleLeaveRoom) {
        leaveRef.current = null;
      }
    };
  }, [leaveRef, handleLeaveRoom]);

  // Lobby (Create / Join / Waiting Room)
  if (!snapshot || mySeat === null || snapshot.phase === 'WAITING') {
    return (
      <OnlineLobbyScreen
        lastConfig={lastConfig}
        initialRoomCode={initialRoomCode}
        connectionStatus={status}
        errorMsg={errorMsg}
        snapshot={snapshot}
        mySeat={mySeat}
        onClearError={() => setErrorMsg(null)}
        onCreateRoom={handleCreateRoom}
        onJoinRoom={handleJoinRoom}
        onStartMatch={() => sendMsg({ type: 'START_MATCH' })}
        onLeaveRoom={handleLeaveRoom}
      />
    );
  }

  // Live Bidding / Round Result
  if (snapshot.phase === 'BIDDING' || snapshot.phase === 'ROUND_RESULT') {
    return (
      <OnlineArenaScreen
        snapshot={snapshot}
        mySeat={mySeat}
        serverOffsetMs={serverOffsetMs}
        connectionStatus={status}
        recentReactions={recentReactions}
        muteOppReactions={muteOppReactions}
        errorMsg={errorMsg}
        onBid={(amount) => sendMsg({ type: 'PLACE_BID', amount })}
        onFold={() => sendMsg({ type: 'FOLD' })}
        onReadyNext={() => sendMsg({ type: 'READY_NEXT' })}
        onSendReaction={(code: OnlineReactionCode) => sendMsg({ type: 'SEND_REACTION', code })}
        onToggleMuteOppReactions={() => setMuteOppReactions((v) => !v)}
      />
    );
  }

  // Match Finished Summary (gracefully handles opponent leaving after match end!)
  const s0 = snapshot.seats[0];
  const s1 = snapshot.seats[1];
  const me = snapshot.seats[mySeat];
  const opp = snapshot.seats[mySeat === 0 ? 1 : 0];
  const oppLeft = !opp;

  const buildFallbackSide = (seatIdx: 0 | 1): PlayerSide => {
    const picks = snapshot.outcomes.map((o) => {
      const won = o.winnerIndex === seatIdx;
      const price = won ? o.winningPrice : 0;
      return {
        slotIndex: o.slot.index,
        slotLabelAr: o.slot.labelAr,
        position: o.slot.position,
        player: won ? o.auctionPlayer : o.altPlayer,
        price,
        isFree: !won || price === 0,
      };
    });
    const spent = picks.reduce((sum, p) => sum + p.price, 0);
    return {
      name: lastKnownNames[seatIdx],
      budget: Math.max(0, snapshot.settings.initialBudget - spent),
      initialBudget: snapshot.settings.initialBudget,
      picks,
    };
  };

  const p1Side: PlayerSide = s0
    ? { name: s0.name, budget: s0.budget, initialBudget: s0.initialBudget, picks: s0.picks }
    : buildFallbackSide(0);
  const p2Side: PlayerSide = s1
    ? { name: s1.name, budget: s1.budget, initialBudget: s1.initialBudget, picks: s1.picks }
    : buildFallbackSide(1);

  return (
    <div className="pb-20 space-y-2">
      <div className="mx-auto max-w-5xl px-3 sm:px-6 pt-3">
        <div className="rounded-2xl border border-[#E2D6BE]/30 bg-[#2B3631] p-3 flex flex-wrap items-center justify-between gap-2">
          <div className="font-tajawal text-xs text-[#CFD9D3]">
            غرفة <strong dir="ltr" className="font-cairo text-[#E2D6BE] select-all allow-select">{snapshot.roomCode}</strong>
            {oppLeft ? (
              <span className="mr-2 font-cairo font-bold text-[#FF9E78]">
                · غادر خصمك الغرفة
              </span>
            ) : (
              opp.rematchReady &&
              !me?.rematchReady && (
                <span className="mr-2 font-cairo font-bold text-[#FF9E78]">
                  · {opp.name} يطلب إعادة التحدي!
                </span>
              )
            )}
          </div>
          <div className="flex items-center gap-2">
            {!oppLeft && me && (
              <button
                type="button"
                disabled={me.rematchReady || !opp.connected}
                onClick={() => sendMsg({ type: 'REQUEST_REMATCH' })}
                className="h-9 px-3.5 rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-xs disabled:opacity-55 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {me.rematchReady ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    بانتظار {opp.name}...
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    إعادة التحدي
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                handleLeaveRoom();
                onExitToOffline();
              }}
              className="h-9 px-3 rounded-xl border border-[#45564E] bg-[#232C28] text-[#BAC9C1] hover:text-[#F5EFE4] font-cairo font-bold text-xs inline-flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              خروج
            </button>
          </div>
        </div>
      </div>

      <SummaryScreen
        format={snapshot.settings.format}
        p1={p1Side}
        p2={p2Side}
        outcomes={snapshot.outcomes}
        onlineMode
        onRematch={() => sendMsg({ type: 'REQUEST_REMATCH' })}
        onNewSetup={handleLeaveRoom}
        onChallengeFriend={() => {
          const hostName = me?.name || lastConfig?.p1Name || 'أحمد';
          const nextSettings: OnlineRoomSettings = {
            format: snapshot.settings.format,
            difficulty: snapshot.settings.difficulty,
            includeRetired: snapshot.settings.includeRetired,
            initialBudget: snapshot.settings.initialBudget,
            selectedLeagues: snapshot.settings.selectedLeagues,
          };
          handleLeaveRoom();
          if (challengeTimerRef.current) clearTimeout(challengeTimerRef.current);
          challengeTimerRef.current = setTimeout(() => {
            challengeTimerRef.current = null;
            if (!isMountedRef.current) return;
            handleCreateRoom(hostName, nextSettings);
          }, 40);
        }}
        onManualVerdict={() => {}}
      />
    </div>
  );
}
