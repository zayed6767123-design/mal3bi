import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Undo2 } from 'lucide-react';
import type { PlayerSide, RoundOutcome, RoundPlan } from '../types/game';
import { sfx } from '../utils/sound';
import { PlayerRevealCard } from './PlayerRevealCard';

interface AuctionArenaProps {
  roundIndex: number;
  totalRounds: number;
  plan: RoundPlan;
  p1: PlayerSide;
  p2: PlayerSide;
  /** Controlled single source of truth from App.tsx */
  outcome: RoundOutcome | null;
  soundEnabled: boolean;
  onRoundComplete: (outcome: RoundOutcome) => void;
  onUndoRound: () => void;
  onAdvanceRound: () => void;
}

/** Converts Arabic-Indic (٠-٩) and Persian (۰-۹) digits to Latin (0-9). */
function toLatinDigits(s: string): string {
  return s
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
}

const QUICK_STEPS = [1, 5, 10, 25];

/**
 * Direct face-to-face live auction:
 * - Single controlled `outcome` prop from App.tsx (zero state desync on resume)
 * - Instant `useRef` guard against rapid double-tap commits
 * - Strict Arabic/Latin integer price validation (no silent empty -> 0)
 * - Preserves typed price when selecting buyer the first time; clears only when switching buyers
 * - Quick +1/+5/+10/+25/0 chips + one-tap "تعديل" undo
 */
export function AuctionArena({
  roundIndex,
  totalRounds,
  plan,
  p1,
  p2,
  outcome,
  soundEnabled,
  onRoundComplete,
  onUndoRound,
  onAdvanceRound,
}: AuctionArenaProps) {
  const isLastRound = roundIndex === totalRounds - 1;

  const [buyerIdx, setBuyerIdx] = useState<0 | 1 | null>(outcome?.winnerIndex ?? null);
  const [priceInput, setPriceInput] = useState<string>(
    outcome ? String(outcome.winningPrice) : ''
  );
  const [error, setError] = useState<string | null>(null);
  const commitLockRef = useRef(false);

  // Release instant lock whenever the round becomes editable again (e.g., after Undo or next round)
  useEffect(() => {
    if (!outcome) {
      commitLockRef.current = false;
    }
  }, [outcome, roundIndex]);

  const selectedBuyer = buyerIdx === 0 ? p1 : buyerIdx === 1 ? p2 : null;
  const normalizedPrice = toLatinDigits(priceInput).trim();
  const isValidDigits = /^\d+$/.test(normalizedPrice);
  const parsedPrice = isValidDigits ? Number(normalizedPrice) : NaN;

  const handleSelectBuyer = (idx: 0 | 1) => {
    sfx.tap(soundEnabled);
    // Only clear typed price when switching from one buyer to the other — keep it on first selection
    if (buyerIdx !== null && buyerIdx !== idx) {
      setPriceInput('');
    }
    setBuyerIdx(idx);
    setError(null);
  };

  const handleQuickAdd = (step: number) => {
    if (!selectedBuyer) {
      setError('اختر أولاً اسم المشتري.');
      return;
    }
    sfx.tap(soundEnabled);
    const current = isValidDigits ? Number(normalizedPrice) : 0;
    const next = Math.min(selectedBuyer.budget, current + step);
    setPriceInput(String(next));
    setError(null);
  };

  const handleSetZero = () => {
    if (!selectedBuyer) {
      setError('اختر أولاً اسم المشتري.');
      return;
    }
    sfx.tap(soundEnabled);
    setPriceInput('0');
    setError(null);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (outcome || commitLockRef.current) return;

    if (buyerIdx === null) {
      setError('اختر أولاً من اشترى اللاعب.');
      return;
    }
    if (!normalizedPrice || !/^\d+$/.test(normalizedPrice)) {
      setError('اكتب المبلغ المتفق عليه (أو اكتب 0 إذا مجاناً).');
      return;
    }
    const buyer = buyerIdx === 0 ? p1 : p2;
    const amount = Number(normalizedPrice);
    if (!Number.isSafeInteger(amount) || amount < 0) {
      setError('اكتب رقماً صحيحاً بالمليون.');
      return;
    }
    if (amount > buyer.budget) {
      setError(`رصيد ${buyer.name} المتاح هو ${buyer.budget}M فقط.`);
      return;
    }

    commitLockRef.current = true;
    const result: RoundOutcome = {
      roundIndex,
      slot: plan.slot,
      auctionPlayer: plan.auctionPlayer,
      altPlayer: plan.altPlayer,
      winnerIndex: buyerIdx,
      winningPrice: amount,
    };
    setError(null);
    sfx.sold(soundEnabled);
    onRoundComplete(result);
  };

  const handleUndo = () => {
    sfx.tap(soundEnabled);
    setBuyerIdx(outcome?.winnerIndex ?? null);
    setPriceInput(outcome ? String(outcome.winningPrice) : '');
    setError(null);
    commitLockRef.current = false;
    onUndoRound();
  };

  // =================== RESULT AFTER SALE ===================
  if (outcome) {
    const winner = outcome.winnerIndex === 0 ? p1 : p2;
    const loser = outcome.winnerIndex === 0 ? p2 : p1;
    const winnerTone = outcome.winnerIndex === 0 ? 'beige' : 'terracotta';

    return (
      <div className="mx-auto w-full max-w-4xl px-3 sm:px-5 py-3 sm:py-5 space-y-3.5">
        <div className="animate-card-reveal rounded-2xl border border-[#E0784D]/45 bg-[#2C3732] px-4 py-3 text-center space-y-1">
          <div className="font-cairo font-extrabold text-base sm:text-xl text-[#F7F3EB]">
            <span className="text-[#E0784D] ml-1.5">تم البيع!</span>
            رسى {outcome.auctionPlayer.nameAr} على{' '}
            <span className={outcome.winnerIndex === 0 ? 'text-[#E2D6BE]' : 'text-[#F09A78]'}>
              {winner.name}
            </span>{' '}
            <span className="tabular-nums text-sm sm:text-base text-[#D1C1A3]">
              ({outcome.winningPrice === 0 ? '0M مجاناً' : `${outcome.winningPrice}M`})
            </span>
          </div>
          <p className="text-xs font-tajawal text-[#C9D2CC]">
            وحصل {loser.name} على البديل بنفس المركز ببلاش (0M)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between px-1 font-cairo text-xs">
              <span
                className={`font-bold ${
                  outcome.winnerIndex === 0 ? 'text-[#E2D6BE]' : 'text-[#F09A78]'
                }`}
              >
                لـ {winner.name}
              </span>
              <span className="tabular-nums text-[#F7F3EB] font-bold">
                {outcome.winningPrice === 0 ? '0M' : `${outcome.winningPrice}M`}
              </span>
            </div>
            <PlayerRevealCard
              player={outcome.auctionPlayer}
              badgeText={outcome.slot.labelAr}
              priceTag={outcome.winningPrice === 0 ? '0M' : `${outcome.winningPrice}M`}
              tone={winnerTone}
              compact
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between px-1 font-cairo text-xs">
              <span className="font-bold text-[#C9D2CC]">لـ {loser.name}</span>
              <span className="tabular-nums text-[#BAC9C1] font-bold">ببلاش · 0M</span>
            </div>
            <PlayerRevealCard
              player={outcome.altPlayer}
              badgeText="البديل المجاني"
              priceTag="0M"
              tone="olive"
              compact
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleUndo}
            className="col-span-1 min-h-[48px] rounded-xl border border-[#45564E] bg-[#232C28] text-[#D6DFDA] font-cairo font-bold text-xs sm:text-sm hover:border-[#E2D6BE]/60 transition inline-flex items-center justify-center gap-1 cursor-pointer"
          >
            <Undo2 className="h-4 w-4 text-[#E2D6BE]" />
            <span>تعديل</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.tap(soundEnabled);
              onAdvanceRound();
            }}
            className="col-span-2 min-h-[48px] rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-sm sm:text-base hover:bg-[#EEE6D6] active:scale-[0.99] transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>
              {isLastRound ? 'عرض النتيجة النهائية' : `اللاعب التالي (${roundIndex + 2}/${totalRounds})`}
            </span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  // =================== ACTIVE LIVE AUCTION CARD + ENTRY ===================
  return (
    <div className="mx-auto w-full max-w-4xl px-3 sm:px-5 py-3 sm:py-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-5 items-start">
        <div className="md:col-span-7">
          <PlayerRevealCard player={plan.auctionPlayer} badgeText={plan.slot.labelAr} />
        </div>

        <form
          onSubmit={handleConfirm}
          className="md:col-span-5 rounded-2xl border border-[#E2D6BE]/25 bg-[#2B3631] p-3.5 sm:p-4 space-y-3 shadow-[0_10px_28px_rgba(0,0,0,0.22)]"
        >
          <div className="text-center md:text-right border-b border-[#E2D6BE]/15 pb-2">
            <div className="font-cairo font-extrabold text-sm sm:text-base text-[#F2EDE3]">
              بعد انتهاء المزايدة
            </div>
            <p className="font-tajawal text-xs text-[#B7C4BC] mt-0.5">
              اختر المشتري ثم المبلغ المتفق عليه
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="block font-cairo font-semibold text-xs text-[#E2D6BE]">
              مين اشترى اللاعب؟
            </span>
            <div className="grid grid-cols-2 gap-2">
              {([0, 1] as const).map((idx) => {
                const side = idx === 0 ? p1 : p2;
                const active = buyerIdx === idx;
                const activeStyle =
                  idx === 0
                    ? 'border-[#E2D6BE] bg-[#E2D6BE] text-[#1D2622]'
                    : 'border-[#E0784D] bg-[#E0784D] text-[#1C120E]';
                const dotColor = idx === 0 ? 'bg-[#E2D6BE]' : 'bg-[#E0784D]';
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectBuyer(idx)}
                    className={`min-h-[48px] rounded-xl border px-2.5 py-2 transition-colors cursor-pointer flex flex-col items-center justify-center min-w-0 ${
                      active
                        ? activeStyle
                        : 'border-[#45564E] bg-[#232C28] text-[#F2EDE3] hover:border-[#93A79D]'
                    }`}
                  >
                    <span className="font-cairo font-extrabold text-sm truncate max-w-full inline-flex items-center gap-1.5">
                      {!active && <span className={`h-2 w-2 rounded-full shrink-0 ${dotColor}`} />}
                      <span className="truncate">{side.name}</span>
                    </span>
                    <span
                      className={`font-tajawal text-[11px] tabular-nums ${
                        active ? 'opacity-80' : 'text-[#9EB0A6]'
                      }`}
                    >
                      معه {side.budget}M
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="bid-price-input" className="block font-cairo font-semibold text-xs text-[#E2D6BE]">
              المبلغ (بالمليون M)
            </label>
            <div className="relative">
              <input
                id="bid-price-input"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={priceInput}
                onChange={(e) => {
                  setPriceInput(e.target.value);
                  setError(null);
                }}
                placeholder="مثال: 20 أو 0"
                className="w-full h-11 rounded-xl border border-[#45564E] bg-[#202925] px-4 pl-11 text-lg font-cairo font-extrabold text-[#F7F3EB] tabular-nums placeholder:text-[#73887E] placeholder:text-sm placeholder:font-normal focus:border-[#E2D6BE] focus:outline-none focus:ring-1 focus:ring-[#E2D6BE]"
              />
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-cairo font-bold text-sm text-[#E2D6BE]">
                M
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              <button
                type="button"
                onClick={handleSetZero}
                className="h-9 rounded-lg border border-[#45564E] bg-[#232C28] text-xs font-cairo font-bold text-[#BAC9C1] hover:border-[#E2D6BE]/60 hover:text-[#F5EFE4] tabular-nums cursor-pointer"
              >
                0
              </button>
              {QUICK_STEPS.map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => handleQuickAdd(step)}
                  className="h-9 rounded-lg border border-[#45564E] bg-[#232C28] text-xs font-cairo font-bold text-[#E2D6BE] hover:border-[#E2D6BE]/70 hover:bg-[#313E38] tabular-nums cursor-pointer"
                >
                  +{step}
                </button>
              ))}
            </div>

            {selectedBuyer && isValidDigits && parsedPrice <= selectedBuyer.budget && (
              <div className="text-xs font-tajawal text-[#BAC9C1] tabular-nums">
                سيبقى مع {selectedBuyer.name}:{' '}
                <strong className="text-[#E2D6BE]">{selectedBuyer.budget - parsedPrice}M</strong>
              </div>
            )}
          </div>

          {error && (
            <p className="rounded-lg border border-[#E0784D]/50 bg-[#3A2823] px-3 py-2 text-xs font-tajawal text-[#F5D6C8]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-sm sm:text-base hover:bg-[#EEE6D6] active:scale-[0.99] transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Check className="h-4 w-4" />
            تأكيد الصفقة وكشف البديل
          </button>
        </form>
      </div>
    </div>
  );
}
