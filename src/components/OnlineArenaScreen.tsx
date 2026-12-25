import { useEffect, useRef, useState } from 'react';
import { BellOff, Check, Clock, Gavel, Hand, MessageSquare, PauseCircle, WifiOff } from 'lucide-react';
import type { OnlineReactionCode, OnlineReactionEvent, OnlineRoomSnapshot } from '../types/online';
import { ONLINE_REACTIONS } from '../types/online';
import { PlayerRevealCard } from './PlayerRevealCard';

interface OnlineArenaScreenProps {
  snapshot: OnlineRoomSnapshot;
  mySeat: 0 | 1;
  serverOffsetMs: number;
  connectionStatus: 'idle' | 'connecting' | 'open' | 'reconnecting' | 'error';
  recentReactions: OnlineReactionEvent[];
  muteOppReactions: boolean;
  errorMsg: string | null;
  onBid: (amount: number) => void;
  onFold: () => void;
  onReadyNext: () => void;
  onSendReaction: (code: OnlineReactionCode) => void;
  onToggleMuteOppReactions: () => void;
}

const INCREMENTS = [1, 5, 10, 25] as const;

export function OnlineArenaScreen({
  snapshot,
  mySeat,
  serverOffsetMs,
  connectionStatus,
  recentReactions,
  muteOppReactions,
  errorMsg,
  onBid,
  onFold,
  onReadyNext,
  onSendReaction,
  onToggleMuteOppReactions,
}: OnlineArenaScreenProps) {
  const [nowTick, setNowTick] = useState(() => Date.now() + serverOffsetMs);
  const [confirmAllIn, setConfirmAllIn] = useState(false);
  const [phrasesOpen, setPhrasesOpen] = useState(false);
  const allInTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bidPendingRef = useRef(false);
  const bidUnlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now() + serverOffsetMs), 100);
    return () => clearInterval(id);
  }, [serverOffsetMs]);

  // Reset pending lock and all-in confirmation whenever server state updates or round changes
  useEffect(() => {
    bidPendingRef.current = false;
    if (bidUnlockTimerRef.current) {
      clearTimeout(bidUnlockTimerRef.current);
      bidUnlockTimerRef.current = null;
    }
    setConfirmAllIn(false);
    if (allInTimerRef.current) {
      clearTimeout(allInTimerRef.current);
      allInTimerRef.current = null;
    }
  }, [snapshot.roundIndex, snapshot.phase, snapshot.bidding?.currentBid, snapshot.bidding?.highBidder, errorMsg]);

  useEffect(() => {
    setPhrasesOpen(false);
  }, [snapshot.roundIndex, snapshot.phase]);

  useEffect(() => {
    return () => {
      if (allInTimerRef.current) clearTimeout(allInTimerRef.current);
      if (bidUnlockTimerRef.current) clearTimeout(bidUnlockTimerRef.current);
    };
  }, []);

  const otherSeat: 0 | 1 = mySeat === 0 ? 1 : 0;
  const me = snapshot.seats[mySeat];
  const opp = snapshot.seats[otherSeat];
  if (!me || !opp) return null;

  const isPaused = snapshot.pausedEndsAt !== null;
  const pauseSecsLeft = isPaused ? Math.max(0, Math.ceil((snapshot.pausedEndsAt! - nowTick) / 1000)) : 0;

  const isBidding = snapshot.phase === 'BIDDING' && snapshot.currentRound && snapshot.bidding;
  const isResult = snapshot.phase === 'ROUND_RESULT' && snapshot.lastOutcome;

  const activeDuration = isBidding ? snapshot.bidding!.timerDurationMs : 15_000;
  const msLeft = isPaused
    ? isBidding
      ? snapshot.bidding!.pausedRemainingMs ?? activeDuration
      : activeDuration
    : Math.max(
        0,
        (isBidding ? snapshot.bidding!.turnEndsAt : isResult ? snapshot.nextRoundEndsAt ?? 0 : 0) - nowTick
      );
  const secondsLeft = Math.ceil(msLeft / 1000);
  const progressPct = activeDuration > 0 ? Math.max(0, Math.min(100, (msLeft / activeDuration) * 100)) : 0;
  const urgent = !isPaused && isBidding && secondsLeft <= 4;

  const fireBid = (amount: number) => {
    if (bidPendingRef.current || isPaused || connectionStatus !== 'open') return;
    bidPendingRef.current = true;
    onBid(amount);
    if (bidUnlockTimerRef.current) clearTimeout(bidUnlockTimerRef.current);
    bidUnlockTimerRef.current = setTimeout(() => {
      bidPendingRef.current = false;
    }, 450);
  };

  const handleAllInClick = () => {
    if (isPaused || connectionStatus !== 'open') return;
    if (!confirmAllIn) {
      setConfirmAllIn(true);
      if (allInTimerRef.current) clearTimeout(allInTimerRef.current);
      allInTimerRef.current = setTimeout(() => setConfirmAllIn(false), 3000);
      return;
    }
    setConfirmAllIn(false);
    if (allInTimerRef.current) {
      clearTimeout(allInTimerRef.current);
      allInTimerRef.current = null;
    }
    fireBid(me.budget);
  };

  const reactionLookup = (code: OnlineReactionCode) =>
    ONLINE_REACTIONS.find((r) => r.code === code);

  const visibleReactions = muteOppReactions
    ? recentReactions.filter((ev) => ev.seat === mySeat)
    : recentReactions;

  const handleSendPhrase = (code: OnlineReactionCode) => {
    onSendReaction(code);
    setPhrasesOpen(false);
  };

  return (
    <div className="mx-auto w-full max-w-lg px-3 sm:px-5 pt-2.5 flex flex-col min-h-[calc(100dvh-5.25rem)]">
      {/* Main Scrollable Content Above Sticky Dock */}
      <div className="flex-1 space-y-2.5 pb-4">
        {connectionStatus === 'reconnecting' && (
          <div className="rounded-xl border border-[#E0784D]/65 bg-[#3B2620] px-3 py-2 text-xs font-cairo font-bold text-[#FFD8CA] flex items-center justify-center gap-2 animate-subtle-fade">
            <WifiOff className="h-3.5 w-3.5" />
            جارٍ إعادة الاتصال بالغرفة...
          </div>
        )}

        {isPaused && (
          <div className="rounded-xl border border-[#E2D6BE]/45 bg-[#2F3B35] px-3 py-2 text-xs font-cairo font-bold text-[#F5EFE4] flex items-center justify-center gap-2 animate-subtle-fade">
            <PauseCircle className="h-4 w-4 text-[#E2D6BE] shrink-0" />
            <span className="truncate">
              {snapshot.pauseReasonAr || 'توقف العداد مؤقتاً'} ({pauseSecsLeft}ث)
            </span>
          </div>
        )}

        {snapshot.poolNotice && snapshot.roundIndex === 0 && isBidding && (
          <div className="rounded-xl border border-[#E2D6BE]/25 bg-[#2B3631] px-3 py-1.5 text-[11px] font-tajawal text-[#E2D6BE] text-center">
            {snapshot.poolNotice}
          </div>
        )}

        {visibleReactions.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 min-h-[28px]">
            {visibleReactions.slice(-3).map((ev) => {
              const meta = reactionLookup(ev.code);
              if (!meta) return null;
              const isMine = ev.seat === mySeat;
              return (
                <div
                  key={ev.id}
                  className={`animate-speech-bubble inline-flex items-center gap-1.5 rounded-2xl px-3 py-1 font-cairo text-xs border shadow-sm ${
                    isMine
                      ? 'rounded-br-sm border-[#E2D6BE]/55 bg-[#2F3B35] text-[#F7F3EB]'
                      : 'rounded-bl-sm border-[#E0784D]/70 bg-[#3B2620] text-[#FFE2D6]'
                  }`}
                >
                  <span
                    className={`font-bold text-[10px] truncate max-w-[78px] ${
                      isMine ? 'text-[#E2D6BE]' : 'text-[#FF9E78]'
                    }`}
                  >
                    {ev.senderName}
                  </span>
                  <span className="h-3 w-px bg-current opacity-25 shrink-0" aria-hidden="true" />
                  <span className="font-extrabold whitespace-nowrap">{meta.label}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* BIDDING CARD */}
        {isBidding && (
          <PlayerRevealCard
            key={snapshot.currentRound!.auctionPlayer.id}
            player={snapshot.currentRound!.auctionPlayer}
            badgeText={`${snapshot.currentRound!.slot.labelAr} · ${snapshot.currentRound!.slot.shortAr}`}
            tone={
              snapshot.bidding!.highBidder === mySeat
                ? 'beige'
                : snapshot.bidding!.highBidder === otherSeat
                  ? 'terracotta'
                  : 'olive'
            }
            compact
          />
        )}

        {/* ROUND RESULT */}
        {isResult && (() => {
          const outcome = snapshot.lastOutcome!;
          const iWon = outcome.winnerIndex === mySeat;
          const winnerName = iWon ? 'أنت' : opp.name;
          const myCard = iWon ? outcome.auctionPlayer : outcome.altPlayer;
          const oppCard = iWon ? outcome.altPlayer : outcome.auctionPlayer;
          const reasonLabel =
            outcome.reason === 'fold'
              ? 'بعد انسحاب المنافس'
              : outcome.reason === 'timeout'
                ? 'مع انتهاء الوقت'
                : 'حسب التناوب';

          return (
            <div className="space-y-3 animate-subtle-fade">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-cairo">
                  <span className="text-[#BAC9C1] font-semibold">نتيجة الجولة</span>
                  <span className="inline-flex items-center gap-1 font-extrabold tabular-nums text-[#E2D6BE]">
                    <Clock className="h-3.5 w-3.5" />
                    {secondsLeft} ث
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#1C2420] overflow-hidden border border-[#E2D6BE]/10">
                  <div className="h-full bg-[#E2D6BE] transition-[width] duration-100" style={{ width: `${progressPct}%` }} />
                </div>
              </div>

              <div
                className={`rounded-2xl border p-3.5 text-center space-y-1 ${
                  iWon ? 'border-[#E2D6BE]/55 bg-[#2B3A33]' : 'border-[#E0784D]/60 bg-[#352622]'
                }`}
              >
                <div className="font-cairo font-extrabold text-lg text-[#F7F3EB]">
                  {iWon ? 'مبروك! الصفقة لك' : `الصفقة ذهبت إلى ${winnerName}`}
                </div>
                <div className="font-tajawal text-xs text-[#CFD9D3]">
                  {outcome.auctionPlayer.nameAr} مقابل{' '}
                  <strong className="font-cairo text-[#E2D6BE] tabular-nums">{outcome.winningPrice}M</strong> · {reasonLabel}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <PlayerRevealCard player={myCard} badgeText={iWon ? 'لاعبك · النجم' : 'لاعبك · البديل'} priceTag={iWon ? `${outcome.winningPrice}M` : 'ببلاش · 0M'} tone={iWon ? 'beige' : 'olive'} compact />
                <PlayerRevealCard player={oppCard} badgeText={!iWon ? `${opp.name} · النجم` : `${opp.name} · البديل`} priceTag={!iWon ? `${outcome.winningPrice}M` : 'ببلاش · 0M'} tone={!iWon ? 'terracotta' : 'olive'} compact />
              </div>

              <button
                type="button"
                disabled={me.readyNext || isPaused}
                onClick={onReadyNext}
                className="w-full min-h-[48px] rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-sm disabled:opacity-65 inline-flex items-center justify-center gap-2 cursor-pointer transition"
              >
                {me.readyNext ? (
                  <>
                    <Check className="h-4 w-4" />
                    جاهز — بانتظار {opp.name}... ({secondsLeft}ث)
                  </>
                ) : (
                  <>
                    {snapshot.roundIndex + 1 < snapshot.totalRounds ? 'الجولة التالية' : 'عرض النتيجة النهائية'}
                    {opp.readyNext ? ` (${opp.name} جاهز!)` : ''}
                  </>
                )}
              </button>
            </div>
          );
        })()}
      </div>

      {/* STICKY BOTTOM BIDDING DOCK (timer + current bid + buttons ALWAYS visible without scrolling!) */}
      {isBidding && (() => {
        const bid = snapshot.bidding!;
        const isHighBidder = bid.highBidder === mySeat;
        const iPassed = bid.passed[mySeat];
        const highBidderName = bid.highBidder === null ? null : bid.highBidder === mySeat ? 'أنت' : opp.name;
        const noBidSeat = snapshot.currentRound!.noBidWinnerSeat;
        const noBidWinnerName = noBidSeat === mySeat ? 'لك' : `لـ ${opp.name}`;
        const dockLocked = connectionStatus !== 'open' || isPaused || isHighBidder || iPassed;

        return (
          <div className="sticky bottom-0 z-20 -mx-3 sm:mx-0 px-3 sm:px-3.5 pt-2.5 pb-3 bg-[#1F2723]/97 backdrop-blur-md border-t sm:border sm:rounded-2xl border-[#E2D6BE]/22 shadow-[0_-8px_24px_rgba(0,0,0,0.3)] space-y-2">
            {/* Timer + Current Bid Row */}
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs font-cairo">
                <div className="min-w-0 truncate">
                  {bid.highBidder === null ? (
                    <span className="text-[#BAC9C1] font-tajawal">
                      بدون مزايدة يذهب <strong className="font-cairo text-[#E2D6BE]">{noBidWinnerName}</strong> ببلاش
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-bold">
                      <Gavel className="h-3.5 w-3.5 text-[#E2D6BE] shrink-0" />
                      <span className={isHighBidder ? 'text-[#E2D6BE]' : 'text-[#FF9E78]'}>
                        {highBidderName}: {bid.currentBid}M
                      </span>
                    </span>
                  )}
                </div>
                <span
                  className={`inline-flex items-center gap-1 font-extrabold tabular-nums shrink-0 ${
                    isPaused ? 'text-[#BAC9C1]' : urgent ? 'text-[#FF9E78]' : 'text-[#E2D6BE]'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {isPaused ? 'متوقف' : `${secondsLeft} ث`}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#151B18] overflow-hidden">
                <div
                  className={`h-full transition-[width] duration-100 ${
                    isPaused ? 'bg-[#73887E]' : urgent ? 'bg-[#E0784D]' : 'bg-[#E2D6BE]'
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-lg border border-[#E0784D]/55 bg-[#3B2620] px-2.5 py-1.5 text-[11px] font-tajawal text-[#FFD8CA] text-center">
                {errorMsg}
              </div>
            )}

            {/* +1 / +5 / +10 / +25 */}
            <div className="grid grid-cols-4 gap-1.5">
              {INCREMENTS.map((inc) => {
                const targetAmount = bid.highBidder === null ? inc : bid.currentBid + inc;
                const disabled = dockLocked || targetAmount > me.budget;
                return (
                  <button
                    key={inc}
                    type="button"
                    disabled={disabled}
                    onClick={() => fireBid(targetAmount)}
                    className="min-h-[46px] rounded-xl border border-[#E2D6BE]/45 bg-[#2B3631] hover:bg-[#3A4A43] active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed text-center transition cursor-pointer"
                  >
                    <div className="font-cairo font-extrabold text-sm text-[#E2D6BE]" dir="ltr">+{inc}</div>
                    <div className="font-tajawal text-[10px] text-[#C9D2CC] tabular-nums">{targetAmount}M</div>
                  </button>
                );
              })}
            </div>

            {/* Clear Fold + 2-tap All-In */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                disabled={dockLocked}
                onClick={onFold}
                className="min-h-[44px] rounded-xl border border-[#E0784D]/55 bg-[#3B2620] hover:bg-[#4B3028] disabled:opacity-35 disabled:cursor-not-allowed text-[#FFD8CA] font-cairo font-extrabold text-[11px] sm:text-xs inline-flex items-center justify-center gap-1 px-2 cursor-pointer transition leading-tight text-center"
              >
                <Hand className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  {bid.highBidder === null ? `انسحاب (${opp.name} ببلاش)` : 'انسحاب'}
                </span>
              </button>

              <button
                type="button"
                disabled={dockLocked || me.budget <= bid.currentBid}
                onClick={handleAllInClick}
                className={`min-h-[44px] rounded-xl disabled:opacity-35 disabled:cursor-not-allowed font-cairo font-extrabold text-xs sm:text-sm tabular-nums cursor-pointer transition ${
                  confirmAllIn
                    ? 'bg-[#E0784D] text-[#1C120E] ring-2 ring-[#FFD8CA]/70'
                    : 'bg-[#E2D6BE] text-[#1D2622] hover:bg-[#EEE6D6]'
                }`}
              >
                {isHighBidder
                  ? 'أنت الأعلى!'
                  : confirmAllIn
                    ? `تأكيد الكل؟ (${me.budget}M)`
                    : `الكل (${me.budget}M)`}
              </button>
            </div>

            {/* Text-only Quick Replies Toggle + Opponent Mute (Floating Compact Popover) */}
            <div className="relative pt-0.5">
              {phrasesOpen && (
                <div
                  role="menu"
                  aria-label="قائمة الردود الجاهزة"
                  className="animate-subtle-fade absolute bottom-full inset-x-0 mb-2 z-30 max-h-[168px] overflow-y-auto rounded-xl border border-[#E2D6BE]/40 bg-[#1B231F]/98 backdrop-blur-md p-2 shadow-[0_-10px_28px_rgba(0,0,0,0.45)] grid grid-cols-2 gap-1.5"
                >
                  {ONLINE_REACTIONS.map((p) => (
                    <button
                      key={p.code}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSendPhrase(p.code)}
                      className="min-h-[34px] px-2.5 rounded-full border border-[#E2D6BE]/30 bg-[#29342F] hover:border-[#E2D6BE]/75 active:scale-[0.97] text-xs font-cairo font-bold text-[#F5EFE4] cursor-pointer transition truncate"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setPhrasesOpen((v) => !v)}
                  aria-expanded={phrasesOpen}
                  aria-label="قائمة الردود الجاهزة"
                  className={`h-9 rounded-xl border active:scale-[0.98] transition inline-flex items-center justify-center gap-1.5 font-cairo font-bold text-xs cursor-pointer ${
                    phrasesOpen
                      ? 'border-[#E2D6BE] bg-[#34423C] text-[#F7F3EB]'
                      : 'border-[#E2D6BE]/30 bg-[#252F2B] text-[#E2D6BE] hover:border-[#E2D6BE]/60'
                  }`}
                >
                  <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                  <span>ردود</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleMuteOppReactions}
                  aria-pressed={muteOppReactions}
                  aria-label={muteOppReactions ? 'إظهار ردود الخصم' : 'كتم ردود الخصم'}
                  className={`h-9 rounded-xl border active:scale-[0.98] transition inline-flex items-center justify-center gap-1.5 font-cairo font-bold text-xs cursor-pointer ${
                    muteOppReactions
                      ? 'border-[#E0784D]/70 bg-[#3B2620] text-[#FF9E78]'
                      : 'border-[#45564E] bg-[#252F2B] text-[#9EB0A6] hover:border-[#E2D6BE]/45'
                  }`}
                >
                  <BellOff className="h-3.5 w-3.5 shrink-0" />
                  <span>{muteOppReactions ? 'الخصم مكتوم' : 'كتم الخصم'}</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Text-only Quick Replies bar during ROUND_RESULT */}
      {isResult && (
        <div className="py-3 border-t border-[#E2D6BE]/12 space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setPhrasesOpen((v) => !v)}
              aria-expanded={phrasesOpen}
              aria-label="قائمة الردود الجاهزة"
              className={`h-10 rounded-xl border active:scale-[0.98] transition inline-flex items-center justify-center gap-1.5 font-cairo font-bold text-xs cursor-pointer ${
                phrasesOpen
                  ? 'border-[#E2D6BE] bg-[#34423C] text-[#F7F3EB]'
                  : 'border-[#E2D6BE]/30 bg-[#252F2B] text-[#E2D6BE] hover:border-[#E2D6BE]/60'
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5 shrink-0" />
              <span>ردود</span>
            </button>
            <button
              type="button"
              onClick={onToggleMuteOppReactions}
              aria-pressed={muteOppReactions}
              aria-label={muteOppReactions ? 'إظهار ردود الخصم' : 'كتم ردود الخصم'}
              className={`h-10 rounded-xl border active:scale-[0.98] transition inline-flex items-center justify-center gap-1.5 font-cairo font-bold text-xs cursor-pointer ${
                muteOppReactions
                  ? 'border-[#E0784D]/70 bg-[#3B2620] text-[#FF9E78]'
                  : 'border-[#45564E] bg-[#252F2B] text-[#9EB0A6] hover:border-[#E2D6BE]/45'
              }`}
            >
              <BellOff className="h-3.5 w-3.5 shrink-0" />
              <span>{muteOppReactions ? 'الخصم مكتوم' : 'كتم الخصم'}</span>
            </button>
          </div>

          {phrasesOpen && (
            <div
              role="menu"
              aria-label="قائمة الردود الجاهزة"
              className="animate-subtle-fade rounded-xl border border-[#E2D6BE]/28 bg-[#1B231F] p-1.5 grid grid-cols-2 gap-1.5"
            >
              {ONLINE_REACTIONS.map((p) => (
                <button
                  key={p.code}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSendPhrase(p.code)}
                  className="min-h-[36px] px-2.5 rounded-full border border-[#E2D6BE]/30 bg-[#29342F] hover:border-[#E2D6BE]/75 active:scale-[0.97] text-xs font-cairo font-bold text-[#F5EFE4] cursor-pointer transition truncate"
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
