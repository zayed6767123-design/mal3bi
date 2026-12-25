/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useMemo, useRef, useState } from 'react';
import { Gavel, Home, LayoutGrid, Radio, Users, Volume2, VolumeX } from 'lucide-react';
import { AuctionArena } from './components/AuctionArena';
import { BrandLogo } from './components/BrandLogo';
import { GroupsScreen } from './components/GroupsScreen';
import { ImageSourcesModal } from './components/ImageSourcesModal';
import type { AutoCreateRoomRequest, OnlineHeaderMeta } from './components/OnlineRoomFlow';
import { OnlineRoomFlow } from './components/OnlineRoomFlow';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RulesModal } from './components/RulesModal';
import { SetupScreen } from './components/SetupScreen';
import { SquadDrawer } from './components/SquadDrawer';
import { SummaryScreen } from './components/SummaryScreen';
import { ALL_PLAYERS, buildRoundPlans, evaluateSquad } from './data/players';
import type {
  MatchConfig,
  MatchHistoryEntry,
  PlayerGroup,
  PlayerSide,
  RoundOutcome,
  RoundPlan,
  SavedActiveMatch,
} from './types/game';
import { FORMATIONS } from './types/game';
import { prefetchPlayerPhotos } from './utils/photoService';
import { sfx } from './utils/sound';
import {
  addMatchHistory,
  clearActiveMatch,
  clearMatchHistory,
  loadActiveMatch,
  loadGroups,
  loadLastConfig,
  loadMatchHistory,
  loadSoundEnabled,
  loadUsedPlayerIds,
  resetUsedPlayerIds,
  saveActiveMatch,
  saveGroups,
  saveLastConfig,
  saveSoundEnabled,
  saveUsedPlayerIds,
} from './utils/storage';

type ScreenState = 'SETUP' | 'ONLINE' | 'GROUPS' | 'PLAYING' | 'SUMMARY';

function readInitialRoomCode(): string {
  if (typeof window === 'undefined') return '';
  try {
    const raw = new URLSearchParams(window.location.search).get('room') || '';
    const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
    return cleaned.length === 5 ? cleaned : '';
  } catch {
    return '';
  }
}

export default function App() {
  const [initialRoomCode, setInitialRoomCode] = useState<string>(() => readInitialRoomCode());
  const [screen, setScreen] = useState<ScreenState>(() =>
    readInitialRoomCode() ? 'ONLINE' : 'SETUP'
  );
  const [onlineMeta, setOnlineMeta] = useState<OnlineHeaderMeta | null>(null);
  const [autoCreateRoom, setAutoCreateRoom] = useState<AutoCreateRoomRequest | null>(null);
  const handleOnlineMetaChange = useCallback((meta: OnlineHeaderMeta | null) => {
    setOnlineMeta(meta);
  }, []);
  const handleAutoCreateConsumed = useCallback(() => {
    setAutoCreateRoom(null);
  }, []);
  const [config, setConfig] = useState<MatchConfig | null>(null);
  const [plans, setPlans] = useState<RoundPlan[]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [p1, setP1] = useState<PlayerSide | null>(null);
  const [p2, setP2] = useState<PlayerSide | null>(null);
  const [outcomes, setOutcomes] = useState<RoundOutcome[]>([]);
  const [usedIds, setUsedIds] = useState<Set<string>>(() => loadUsedPlayerIds());
  const [history, setHistory] = useState<MatchHistoryEntry[]>(() => loadMatchHistory());
  const [groups, setGroups] = useState<PlayerGroup[]>(() => loadGroups());
  const [lastConfig, setLastConfig] = useState<MatchConfig | null>(() => loadLastConfig());
  const [savedMatch, setSavedMatch] = useState<SavedActiveMatch | null>(() => loadActiveMatch());
  const [initialGroupId, setInitialGroupId] = useState<string | null>(null);
  const [currentMatchId, setCurrentMatchId] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());

  const [squadDrawerOpen, setSquadDrawerOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [poolNotice, setPoolNotice] = useState<string | null>(null);
  const roundLockRef = useRef<number | null>(null);
  const onlineLeaveRef = useRef<(() => void) | null>(null);
  const poolNoticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showPoolNotice = (message: string | null, durationMs = 4000) => {
    if (poolNoticeTimerRef.current) {
      clearTimeout(poolNoticeTimerRef.current);
      poolNoticeTimerRef.current = null;
    }
    setPoolNotice(message);
    if (message) {
      poolNoticeTimerRef.current = setTimeout(() => {
        poolNoticeTimerRef.current = null;
        setPoolNotice(null);
      }, durationMs);
    }
  };

  const updateGroups = (updater: (prev: PlayerGroup[]) => PlayerGroup[]) => {
    setGroups((prev) => {
      const next = updater(prev);
      saveGroups(next);
      return next;
    });
  };

  const handleCreateGroup = (name: string, p1Name: string, p2Name: string) => {
    const newGroup: PlayerGroup = {
      id: `grp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      p1Name,
      p2Name,
      createdAt: new Date().toISOString(),
    };
    updateGroups((prev) => [newGroup, ...prev]);
    sfx.tap(soundEnabled);
  };

  const handleUpdateGroup = (id: string, name: string, p1Name: string, p2Name: string) => {
    updateGroups((prev) =>
      prev.map((g) => (g.id === id ? { ...g, name, p1Name, p2Name } : g))
    );
    sfx.tap(soundEnabled);
  };

  const handleDeleteGroup = (id: string) => {
    updateGroups((prev) => prev.filter((g) => g.id !== id));
    if (initialGroupId === id) setInitialGroupId(null);
    sfx.tap(soundEnabled);
  };

  const handleStartWithGroup = (groupId: string) => {
    setInitialGroupId(groupId);
    setScreen('SETUP');
    sfx.tap(soundEnabled);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalVerifiedCount = useMemo(
    () => ALL_PLAYERS.filter((p) => Boolean(p.verifiedPhoto)).length,
    []
  );

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    saveSoundEnabled(next);
    if (next) sfx.tap(true);
  };

  const persistSnapshot = (
    matchId: string,
    cfg: MatchConfig,
    roundPlans: RoundPlan[],
    rIdx: number,
    side1: PlayerSide,
    side2: PlayerSide,
    roundOutcomes: RoundOutcome[]
  ) => {
    const snap: SavedActiveMatch = {
      matchId,
      config: cfg,
      plans: roundPlans,
      roundIndex: rIdx,
      p1: side1,
      p2: side2,
      outcomes: roundOutcomes,
      updatedAt: new Date().toISOString(),
    };
    saveActiveMatch(snap);
    setSavedMatch(snap);
  };

  const startMatch = (nextConfig: MatchConfig) => {
    const formation = FORMATIONS[nextConfig.format];
    const { plans: roundPlans, recycledPositions, expansionReasonAr } = buildRoundPlans(
      formation.slots,
      nextConfig.selectedLeagues,
      nextConfig.difficulty,
      nextConfig.includeRetired,
      usedIds
    );

    const nextUsed = new Set(usedIds);
    // Clear only the specific positions that ran out of fresh players
    if (recycledPositions.length > 0) {
      const recycleSet = new Set(recycledPositions);
      for (const p of ALL_PLAYERS) {
        if (recycleSet.has(p.position)) nextUsed.delete(p.id);
      }
    }
    for (const rp of roundPlans) {
      nextUsed.add(rp.auctionPlayer.id);
      nextUsed.add(rp.altPlayer.id);
    }
    setUsedIds(nextUsed);
    saveUsedPlayerIds(nextUsed);
    saveLastConfig(nextConfig);
    setLastConfig(nextConfig);

    if (expansionReasonAr) {
      showPoolNotice(expansionReasonAr, 4500);
    } else if (recycledPositions.length > 0) {
      showPoolNotice('تم تجديد قائمة بعض المراكز تلقائياً لتستمر بدون توقف.', 3500);
    } else {
      showPoolNotice(null);
    }

    roundLockRef.current = null;

    const matchPlayers = roundPlans.flatMap((r) => [r.auctionPlayer, r.altPlayer]);
    prefetchPlayerPhotos(matchPlayers).catch(() => {});

    const matchId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const side1: PlayerSide = {
      name: nextConfig.p1Name,
      budget: nextConfig.initialBudget,
      initialBudget: nextConfig.initialBudget,
      picks: [],
    };
    const side2: PlayerSide = {
      name: nextConfig.p2Name,
      budget: nextConfig.initialBudget,
      initialBudget: nextConfig.initialBudget,
      picks: [],
    };

    setConfig(nextConfig);
    setPlans(roundPlans);
    setRoundIndex(0);
    setOutcomes([]);
    setCurrentMatchId(matchId);
    setP1(side1);
    setP2(side2);
    persistSnapshot(matchId, nextConfig, roundPlans, 0, side1, side2, []);

    setSquadDrawerOpen(false);
    setConfirmExit(false);
    sfx.reveal(soundEnabled);
    setScreen('PLAYING');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeMatch = () => {
    if (!savedMatch) return;
    setConfig(savedMatch.config);
    setPlans(savedMatch.plans);
    setRoundIndex(savedMatch.roundIndex);
    setP1(savedMatch.p1);
    setP2(savedMatch.p2);
    setOutcomes(savedMatch.outcomes);
    setCurrentMatchId(savedMatch.matchId);
    sfx.tap(soundEnabled);
    setScreen('PLAYING');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDiscardSavedMatch = () => {
    clearActiveMatch();
    setSavedMatch(null);
    sfx.tap(soundEnabled);
  };

  const handleRoundComplete = (outcome: RoundOutcome) => {
    if (!config || !p1 || !p2) return;
    // Synchronous ref lock + state check prevents any rapid double commit
    if (roundLockRef.current === outcome.roundIndex) return;
    if (outcomes.some((o) => o.roundIndex === outcome.roundIndex)) return;
    roundLockRef.current = outcome.roundIndex;

    const applyTo = (side: PlayerSide, isWinner: boolean): PlayerSide => {
      const player = isWinner ? outcome.auctionPlayer : outcome.altPlayer;
      const price = isWinner ? outcome.winningPrice : 0;
      return {
        ...side,
        budget: Math.max(0, side.budget - price),
        picks: [
          ...side.picks,
          {
            slotIndex: outcome.slot.index,
            slotLabelAr: outcome.slot.labelAr,
            position: outcome.slot.position,
            player,
            price,
            isFree: !isWinner || price === 0,
          },
        ],
      };
    };

    const nextOutcomes = [...outcomes, outcome];
    const nextP1 = applyTo(p1, outcome.winnerIndex === 0);
    const nextP2 = applyTo(p2, outcome.winnerIndex === 1);

    setOutcomes(nextOutcomes);
    setP1(nextP1);
    setP2(nextP2);
    persistSnapshot(currentMatchId, config, plans, roundIndex, nextP1, nextP2, nextOutcomes);
  };

  const handleUndoLastRound = () => {
    if (!config || !p1 || !p2) return;
    const target = outcomes.find((o) => o.roundIndex === roundIndex);
    if (!target) return;

    roundLockRef.current = null;
    const revertSide = (side: PlayerSide, wasWinner: boolean): PlayerSide => {
      const refund = wasWinner ? target.winningPrice : 0;
      return {
        ...side,
        budget: Math.min(side.initialBudget, side.budget + refund),
        picks: side.picks.filter((pk) => pk.slotIndex !== target.slot.index),
      };
    };

    const nextOutcomes = outcomes.filter((o) => o.roundIndex !== roundIndex);
    const nextP1 = revertSide(p1, target.winnerIndex === 0);
    const nextP2 = revertSide(p2, target.winnerIndex === 1);

    setOutcomes(nextOutcomes);
    setP1(nextP1);
    setP2(nextP2);
    persistSnapshot(currentMatchId, config, plans, roundIndex, nextP1, nextP2, nextOutcomes);
  };

  const handleAdvanceRound = () => {
    roundLockRef.current = null;
    if (roundIndex + 1 < plans.length) {
      const nextIdx = roundIndex + 1;
      setRoundIndex(nextIdx);
      if (config && p1 && p2) {
        persistSnapshot(currentMatchId, config, plans, nextIdx, p1, p2, outcomes);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    clearActiveMatch();
    setSavedMatch(null);

    if (config && p1 && p2) {
      const e1 = evaluateSquad(p1);
      const e2 = evaluateSquad(p2);
      const isDraw = Math.abs(e1.totalScore - e2.totalScore) < 0.05;
      const winnerName = isDraw ? 'تعادل' : e1.totalScore > e2.totalScore ? p1.name : p2.name;

      const entry: MatchHistoryEntry = {
        id: currentMatchId,
        dateIso: new Date().toISOString(),
        format: config.format,
        difficulty: config.difficulty,
        p1Name: p1.name,
        p2Name: p2.name,
        p1Score: e1.totalScore,
        p2Score: e2.totalScore,
        winnerName,
        isDraw,
        p1BudgetLeft: p1.budget,
        p2BudgetLeft: p2.budget,
        judgedBy: 'auto',
      };
      setHistory(addMatchHistory(entry));
    }
    sfx.victory(soundEnabled);
    setScreen('SUMMARY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleManualVerdict = (winnerName: string, isDraw: boolean) => {
    if (!config || !p1 || !p2) return;
    const e1 = evaluateSquad(p1);
    const e2 = evaluateSquad(p2);
    const entry: MatchHistoryEntry = {
      id: currentMatchId,
      dateIso: new Date().toISOString(),
      format: config.format,
      difficulty: config.difficulty,
      p1Name: p1.name,
      p2Name: p2.name,
      p1Score: e1.totalScore,
      p2Score: e2.totalScore,
      winnerName,
      isDraw,
      p1BudgetLeft: p1.budget,
      p2BudgetLeft: p2.budget,
      judgedBy: 'manual',
    };
    setHistory(addMatchHistory(entry));
    sfx.sold(soundEnabled);
  };

  const handleResetUsedPool = () => {
    resetUsedPlayerIds();
    setUsedIds(new Set());
    showPoolNotice('تم تصفير سجل اللاعبين؛ كل النجوم جاهزون من جديد.', 3000);
    sfx.tap(soundEnabled);
  };

  const handleClearHistory = () => {
    clearMatchHistory();
    setHistory([]);
    sfx.tap(soundEnabled);
  };

  const clearRoomUrlParam = () => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('room')) {
        url.searchParams.delete('room');
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      }
    } catch {
      // ignore
    }
  };

  const handleGoHome = () => {
    if (screen === 'PLAYING' || (screen === 'ONLINE' && onlineMeta?.active)) {
      setConfirmExit(true);
      return;
    }
    if (screen === 'ONLINE') {
      setInitialRoomCode('');
      clearRoomUrlParam();
    }
    setScreen('SETUP');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isInActivePlay = screen === 'PLAYING' || Boolean(screen === 'ONLINE' && onlineMeta?.active);
  const activeP1 = screen === 'ONLINE' ? onlineMeta?.p1 ?? null : p1;
  const activeP2 = screen === 'ONLINE' ? onlineMeta?.p2 ?? null : p2;
  const activeFormat = screen === 'ONLINE' ? onlineMeta?.format ?? null : config?.format ?? null;
  const activeRoundIndex = screen === 'ONLINE' ? onlineMeta?.roundIndex ?? 0 : roundIndex;
  const activeTotalRounds = screen === 'ONLINE' ? onlineMeta?.totalRounds ?? 0 : plans.length;

  return (
    <div className="min-h-screen flex flex-col bg-[#232C28] text-[#F2EDE3]">
      {/* Compact Sticky Top Bar + Persistent Live Players/Budgets Strip */}
      <div className="sticky top-0 z-30 bg-[#1F2723]/95 backdrop-blur-md border-b border-[#E2D6BE]/15">
        <header className="mx-auto w-full max-w-5xl px-3 sm:px-5 h-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleGoHome}
            className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2D6BE] rounded-lg cursor-pointer"
            aria-label="العودة إلى الرئيسية - ملعبي"
          >
            <BrandLogo variant="compact" />
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isInActivePlay && <PWAInstallButton />}
            {isInActivePlay && (
              <button
                type="button"
                onClick={() => setSquadDrawerOpen(true)}
                className="h-8 px-2.5 rounded-lg border border-[#45564E] bg-[#2B3631] text-[#F2EDE3] text-[11px] font-cairo font-bold hover:border-[#E2D6BE]/70 transition-colors inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <LayoutGrid className="h-3.5 w-3.5 text-[#E2D6BE]" />
                التشكيلات
              </button>
            )}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? 'كتم الصوت' : 'تفعيل الصوت'}
              className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[#45564E] bg-[#2B3631] text-[#E2D6BE] hover:border-[#E2D6BE]/70 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5 text-[#9EB0A6]" />}
            </button>
            {screen !== 'SETUP' && (
              <button
                type="button"
                onClick={handleGoHome}
                aria-label="الرئيسية"
                className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[#45564E] bg-[#2B3631] text-[#F2EDE3] hover:border-[#E2D6BE]/70 transition-colors cursor-pointer"
              >
                <Home className="h-3.5 w-3.5 text-[#E2D6BE]" />
              </button>
            )}
          </div>
        </header>

        {/* Always-Visible Live Player Names & Remaining Budgets During Offline & Online Gameplay */}
        {isInActivePlay && activeP1 && activeP2 && activeTotalRounds > 0 && (
          <div className="border-t border-[#E2D6BE]/10 bg-[#27312C]">
            <div className="mx-auto w-full max-w-5xl px-3 sm:px-5 h-9 flex items-center justify-between gap-2 text-xs font-cairo">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-bold text-[#F5EFE4] truncate max-w-[92px] sm:max-w-[160px]">
                  {activeP1.name}
                </span>
                <span className="font-extrabold text-[#E2D6BE] tabular-nums whitespace-nowrap">
                  {activeP1.budget}M
                </span>
              </div>

              <span className="text-[11px] font-bold text-[#BAC9C1] tabular-nums whitespace-nowrap shrink-0 inline-flex items-center gap-1.5">
                {screen === 'ONLINE' && onlineMeta && (
                  <span
                    className={`h-2 w-2 rounded-full ${
                      onlineMeta.oppConnected ? 'bg-[#6BE59B]' : 'bg-[#E0784D]'
                    }`}
                    title={onlineMeta.oppConnected ? 'الخصم متصل' : 'الخصم غير متصل'}
                  />
                )}
                {activeRoundIndex + 1} / {activeTotalRounds}
              </span>

              <div className="flex items-center gap-1.5 min-w-0 justify-end">
                <span className="font-extrabold text-[#E2D6BE] tabular-nums whitespace-nowrap">
                  {activeP2.budget}M
                </span>
                <span className="font-bold text-[#F5EFE4] truncate max-w-[92px] sm:max-w-[160px]">
                  {activeP2.name}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {poolNotice && (
        <div className="mx-auto w-full max-w-5xl px-3 pt-2.5 animate-subtle-fade">
          <div className="rounded-xl border border-[#E2D6BE]/30 bg-[#2C3732] px-3 py-2 text-xs font-tajawal text-[#F5EFE4] text-center">
            {poolNotice}
          </div>
        </div>
      )}

      <main className="flex-1">
        {screen === 'SETUP' && (
          <SetupScreen
            usedCount={usedIds.size}
            totalVerifiedCount={totalVerifiedCount}
            history={history}
            groups={groups}
            initialGroupId={initialGroupId}
            lastConfig={lastConfig}
            savedMatch={savedMatch}
            onStart={startMatch}
            onResumeMatch={handleResumeMatch}
            onDiscardSavedMatch={handleDiscardSavedMatch}
            onResetUsedPool={handleResetUsedPool}
            onClearHistory={handleClearHistory}
            onOpenRules={() => setRulesOpen(true)}
            onOpenGroups={() => {
              setScreen('GROUPS');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {screen === 'ONLINE' && (
          <OnlineRoomFlow
            lastConfig={lastConfig}
            initialRoomCode={initialRoomCode}
            soundEnabled={soundEnabled}
            autoCreateRequest={autoCreateRoom}
            onAutoCreateConsumed={handleAutoCreateConsumed}
            leaveRef={onlineLeaveRef}
            onHeaderMetaChange={handleOnlineMetaChange}
            onExitToOffline={() => {
              setAutoCreateRoom(null);
              setInitialRoomCode('');
              clearRoomUrlParam();
              setScreen('SETUP');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {screen === 'GROUPS' && (
          <GroupsScreen
            groups={groups}
            onCreateGroup={handleCreateGroup}
            onUpdateGroup={handleUpdateGroup}
            onDeleteGroup={handleDeleteGroup}
            onStartWithGroup={handleStartWithGroup}
          />
        )}

        {screen === 'PLAYING' && config && p1 && p2 && plans[roundIndex] && (
          <AuctionArena
            key={`${currentMatchId}-${roundIndex}`}
            roundIndex={roundIndex}
            totalRounds={plans.length}
            plan={plans[roundIndex]}
            p1={p1}
            p2={p2}
            outcome={outcomes.find((o) => o.roundIndex === roundIndex) ?? null}
            soundEnabled={soundEnabled}
            onRoundComplete={handleRoundComplete}
            onUndoRound={handleUndoLastRound}
            onAdvanceRound={handleAdvanceRound}
          />
        )}

        {screen === 'SUMMARY' && config && p1 && p2 && (
          <div className="pb-20">
            <SummaryScreen
              format={config.format}
              p1={p1}
              p2={p2}
              outcomes={outcomes}
              onRematch={() => startMatch(config)}
              onNewSetup={() => {
                setScreen('SETUP');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onChallengeFriend={() => {
                setInitialRoomCode('');
                clearRoomUrlParam();
                setAutoCreateRoom({
                  id: Date.now(),
                  name: p1.name || config.p1Name || 'أحمد',
                  settings: {
                    format: config.format,
                    difficulty: config.difficulty,
                    includeRetired: config.includeRetired,
                    initialBudget: config.initialBudget,
                    selectedLeagues: config.selectedLeagues,
                  },
                });
                sfx.tap(soundEnabled);
                setScreen('ONLINE');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onManualVerdict={handleManualVerdict}
            />
          </div>
        )}
      </main>

      <footer className={`border-t border-[#E2D6BE]/10 py-4 px-3 text-center space-y-1.5 ${!isInActivePlay ? 'mb-14' : ''}`}>
        <p className="font-tajawal text-[11px] text-[#9EB0A6]">
          ملعبي · النجوم العالميين والدوري العربي
        </p>
        <div className="flex items-center justify-center gap-3 text-[11px] font-tajawal text-[#BAC9C1]">
          <button
            type="button"
            onClick={() => setRulesOpen(true)}
            className="hover:text-[#E2D6BE] underline underline-offset-4 cursor-pointer"
          >
            طريقة اللعب
          </button>
          <span aria-hidden="true" className="text-[#5A6D64]">·</span>
          <button
            type="button"
            onClick={() => setSourcesOpen(true)}
            className="hover:text-[#E2D6BE] underline underline-offset-4 cursor-pointer"
          >
            مصادر الصور
          </button>
        </div>
      </footer>

      {/* Compact Bottom Navigation Bar (hidden during active offline/online auction) */}
      {!isInActivePlay && (
        <nav
          aria-label="التنقل الرئيسي"
          className="fixed bottom-0 inset-x-0 z-30 border-t border-[#E2D6BE]/15 bg-[#1F2723]/96 backdrop-blur-md"
        >
          <div className="mx-auto max-w-5xl grid grid-cols-3 h-14">
            <button
              type="button"
              onClick={() => {
                setInitialRoomCode('');
                clearRoomUrlParam();
                setScreen('SETUP');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-cairo font-bold cursor-pointer transition-colors ${
                screen === 'SETUP' || screen === 'SUMMARY'
                  ? 'text-[#E2D6BE]'
                  : 'text-[#9EB0A6] hover:text-[#F5EFE4]'
              }`}
            >
              <Gavel className="h-4 w-4" />
              <span>المزاد</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setScreen('ONLINE');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-cairo font-bold cursor-pointer transition-colors ${
                screen === 'ONLINE'
                  ? 'text-[#E0784D]'
                  : 'text-[#9EB0A6] hover:text-[#F5EFE4]'
              }`}
            >
              <Radio className="h-4 w-4" />
              <span>غرفة أونلاين</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setInitialRoomCode('');
                clearRoomUrlParam();
                setScreen('GROUPS');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-cairo font-bold cursor-pointer transition-colors ${
                screen === 'GROUPS'
                  ? 'text-[#E2D6BE]'
                  : 'text-[#9EB0A6] hover:text-[#F5EFE4]'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>
                مجموعاتي{groups.length > 0 ? ` (${groups.length})` : ''}
              </span>
            </button>
          </div>
        </nav>
      )}

      <RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
      <ImageSourcesModal open={sourcesOpen} onClose={() => setSourcesOpen(false)} />

      {activeP1 && activeP2 && activeFormat && (
        <SquadDrawer
          open={squadDrawerOpen}
          onClose={() => setSquadDrawerOpen(false)}
          format={activeFormat}
          p1={activeP1}
          p2={activeP2}
        />
      )}

      {confirmExit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-subtle-fade"
          role="dialog"
          aria-modal="true"
          onClick={() => setConfirmExit(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl border border-[#E2D6BE]/30 bg-[#2A3530] p-5 text-center space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-cairo font-bold text-base text-[#F5EFE4]">مغادرة المباراة؟</h2>
            <p className="font-tajawal text-xs text-[#C9D2CC]">
              سيتم فقدان التشكيلات الحالية.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="min-h-[42px] rounded-xl border border-[#45564E] bg-[#232C28] font-cairo font-semibold text-xs text-[#F2EDE3] cursor-pointer"
              >
                متابعة
              </button>
              <button
                type="button"
                onClick={() => {
                  if (screen === 'ONLINE') {
                    onlineLeaveRef.current?.();
                  }
                  setConfirmExit(false);
                  setOnlineMeta(null);
                  setInitialRoomCode('');
                  clearRoomUrlParam();
                  setScreen('SETUP');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[42px] rounded-xl bg-[#E2D6BE] font-cairo font-extrabold text-xs text-[#1D2622] cursor-pointer"
              >
                مغادرة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
