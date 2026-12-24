import { useMemo, useState } from 'react';
import { Award, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { evaluateSquad } from '../data/players';
import type { FormatMode, Player, PlayerSide, RoundOutcome } from '../types/game';
import { FORMATIONS } from '../types/game';
import { BrandLogo } from './BrandLogo';
import { PitchView } from './PitchView';
import { PlayerRevealCard } from './PlayerRevealCard';

interface SummaryScreenProps {
  format: FormatMode;
  p1: PlayerSide;
  p2: PlayerSide;
  outcomes: RoundOutcome[];
  onlineMode?: boolean;
  onRematch: () => void;
  onNewSetup: () => void;
  onManualVerdict: (winnerName: string, isDraw: boolean) => void;
}

function LineRow({
  label,
  v1,
  v2,
}: {
  label: string;
  v1: number | null;
  v2: number | null;
}) {
  if (v1 === null && v2 === null) return null;
  const n1 = v1 ?? 0;
  const n2 = v2 ?? 0;
  return (
    <div className="grid grid-cols-3 items-center py-2 text-xs font-tajawal">
      <div
        className={`text-right font-cairo font-bold tabular-nums ${
          n1 > n2 ? 'text-[#E2D6BE]' : 'text-[#D6DFDA]'
        }`}
      >
        {v1 ?? '—'}
      </div>
      <div className="text-center text-[11px] text-[#9EB0A6]">{label}</div>
      <div
        className={`text-left font-cairo font-bold tabular-nums ${
          n2 > n1 ? 'text-[#E2D6BE]' : 'text-[#D6DFDA]'
        }`}
      >
        {v2 ?? '—'}
      </div>
    </div>
  );
}

export function SummaryScreen({
  format,
  p1,
  p2,
  outcomes,
  onlineMode = false,
  onRematch,
  onNewSetup,
  onManualVerdict,
}: SummaryScreenProps) {
  const [mobilePitchTab, setMobilePitchTab] = useState<0 | 1>(0);
  const [manualWinner, setManualWinner] = useState<0 | 1 | 'draw' | null>(null);
  const [inspected, setInspected] = useState<{ player: Player; price: number; isFree: boolean } | null>(null);

  const eval1 = useMemo(() => evaluateSquad(p1), [p1]);
  const eval2 = useMemo(() => evaluateSquad(p2), [p2]);

  const autoWinner: 0 | 1 | 'draw' =
    Math.abs(eval1.totalScore - eval2.totalScore) < 0.05
      ? 'draw'
      : eval1.totalScore > eval2.totalScore
        ? 0
        : 1;

  const finalWinner = manualWinner ?? autoWinner;
  const winnerLabel =
    finalWinner === 'draw' ? 'تعادل' : finalWinner === 0 ? p1.name : p2.name;

  const handleSetManual = (choice: 0 | 1 | 'draw') => {
    setManualWinner(choice);
    const name = choice === 'draw' ? 'تعادل' : choice === 0 ? p1.name : p2.name;
    onManualVerdict(name, choice === 'draw');
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-3 sm:px-6 py-4 sm:py-8 space-y-5">
      {/* Winner Summary Banner */}
      <section className="animate-card-reveal rounded-2xl border border-[#E2D6BE]/35 bg-[#2B3631] p-4 sm:p-6 text-center shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
        <div className="flex justify-center mb-2.5">
          <BrandLogo variant="emblem" />
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs font-cairo font-semibold text-[#E2D6BE]">
          <Award className="h-3.5 w-3.5" />
          نهاية مزاد {FORMATIONS[format].titleAr}
          {manualWinner !== null && <span>· بقرار الحكم</span>}
        </div>
        <h1 className="font-cairo font-extrabold text-2xl sm:text-3xl text-[#F7F3EB] mt-1">
          {finalWinner === 'draw' ? 'تعادل مستحق' : `الفائز: ${winnerLabel}`}
        </h1>

        {/* Clean Score Comparison: Pure Team Rating Only */}
        <div className="mt-4 grid grid-cols-3 max-w-md mx-auto border-y border-[#E2D6BE]/15 py-3 divide-x divide-x-reverse divide-[#E2D6BE]/15">
          <div className="px-2 min-w-0">
            <div className="text-[11px] font-tajawal text-[#BAC9C1] truncate">{p1.name}</div>
            <div
              className={`font-cairo font-extrabold text-2xl tabular-nums ${
                finalWinner === 0 ? 'text-[#E2D6BE]' : 'text-[#F5EFE4]'
              }`}
            >
              {eval1.avgRating}
            </div>
            <div className="text-[10px] text-[#9EB0A6] font-tajawal">معدل التشكيلة</div>
          </div>
          <div className="px-2 flex items-center justify-center font-cairo font-bold text-sm text-[#93A79D]">
            ضد
          </div>
          <div className="px-2 min-w-0">
            <div className="text-[11px] font-tajawal text-[#BAC9C1] truncate">{p2.name}</div>
            <div
              className={`font-cairo font-extrabold text-2xl tabular-nums ${
                finalWinner === 1 ? 'text-[#E2D6BE]' : 'text-[#F5EFE4]'
              }`}
            >
              {eval2.avgRating}
            </div>
            <div className="text-[10px] text-[#9EB0A6] font-tajawal">معدل التشكيلة</div>
          </div>
        </div>

        {/* Simple Line-by-Line Rating Comparison */}
        <div className="mt-3 max-w-xs mx-auto divide-y divide-[#3A4942]">
          <LineRow label="الحراسة" v1={eval1.lineRatings.GK} v2={eval2.lineRatings.GK} />
          <LineRow label="الدفاع" v1={eval1.lineRatings.DEF} v2={eval2.lineRatings.DEF} />
          <LineRow label="الوسط" v1={eval1.lineRatings.MID} v2={eval2.lineRatings.MID} />
          <LineRow label="الهجوم" v1={eval1.lineRatings.FWD} v2={eval2.lineRatings.FWD} />
        </div>

        {/* Manual Judge Override (Offline face-to-face mode only) */}
        {!onlineMode && (
          <>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-cairo">
              <span className="text-[#BAC9C1] ml-1">تحديد يدوي:</span>
              <button
                type="button"
                onClick={() => handleSetManual(0)}
                className={`min-h-[34px] px-3 rounded-lg border font-bold cursor-pointer whitespace-nowrap ${
                  finalWinner === 0 && manualWinner !== null
                    ? 'border-[#E2D6BE] bg-[#E2D6BE] text-[#1D2622]'
                    : 'border-[#45564E] bg-[#232C28] text-[#D6DFDA]'
                }`}
              >
                {p1.name}
              </button>
              <button
                type="button"
                onClick={() => handleSetManual(1)}
                className={`min-h-[34px] px-3 rounded-lg border font-bold cursor-pointer whitespace-nowrap ${
                  finalWinner === 1 && manualWinner !== null
                    ? 'border-[#E2D6BE] bg-[#E2D6BE] text-[#1D2622]'
                    : 'border-[#45564E] bg-[#232C28] text-[#D6DFDA]'
                }`}
              >
                {p2.name}
              </button>
              <button
                type="button"
                onClick={() => handleSetManual('draw')}
                className={`min-h-[34px] px-3 rounded-lg border font-bold cursor-pointer whitespace-nowrap ${
                  finalWinner === 'draw' && manualWinner !== null
                    ? 'border-[#E2D6BE] bg-[#E2D6BE] text-[#1D2622]'
                    : 'border-[#45564E] bg-[#232C28] text-[#D6DFDA]'
                }`}
              >
                تعادل
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md mx-auto">
              <button
                type="button"
                onClick={onRematch}
                className="min-h-[46px] px-4 rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-sm hover:bg-[#EEE6D6] transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                مباراة جديدة
              </button>
              <button
                type="button"
                onClick={onNewSetup}
                className="min-h-[46px] px-4 rounded-xl border border-[#45564E] bg-[#232C28] text-[#F2EDE3] font-cairo font-bold text-sm hover:border-[#E2D6BE]/60 transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#E2D6BE]" />
                تغيير الإعدادات
              </button>
            </div>
          </>
        )}
      </section>

      {/* Mobile Pitch Switcher */}
      <div className="grid grid-cols-2 sm:hidden rounded-xl bg-[#2B3631] p-1 border border-[#45564E]">
        <button
          type="button"
          onClick={() => setMobilePitchTab(0)}
          className={`min-h-[38px] rounded-lg font-cairo font-bold text-xs cursor-pointer truncate px-2 ${
            mobilePitchTab === 0 ? 'bg-[#E2D6BE] text-[#1D2622]' : 'text-[#C9D2CC]'
          }`}
        >
          تشكيلة {p1.name}
        </button>
        <button
          type="button"
          onClick={() => setMobilePitchTab(1)}
          className={`min-h-[38px] rounded-lg font-cairo font-bold text-xs cursor-pointer truncate px-2 ${
            mobilePitchTab === 1 ? 'bg-[#E2D6BE] text-[#1D2622]' : 'text-[#C9D2CC]'
          }`}
        >
          تشكيلة {p2.name}
        </button>
      </div>

      {/* Dual Tactical Pitch View */}
      <section className="space-y-2">
        <p className="text-[11px] font-tajawal text-[#BAC9C1] text-center">
          اضغط على أي لاعب لعرض صورته ومعلومات ناديه السابق
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={mobilePitchTab === 0 ? 'block' : 'hidden sm:block'}>
            <PitchView
              title={p1.name}
              format={format}
              picks={p1.picks}
              budgetLeft={p1.budget}
              highlightWinner={finalWinner === 0}
              onSelectPlayer={(player, price, isFree) => setInspected({ player, price, isFree })}
            />
          </div>
          <div className={mobilePitchTab === 1 ? 'block' : 'hidden sm:block'}>
            <PitchView
              title={p2.name}
              format={format}
              picks={p2.picks}
              budgetLeft={p2.budget}
              highlightWinner={finalWinner === 1}
              onSelectPlayer={(player, price, isFree) => setInspected({ player, price, isFree })}
            />
          </div>
        </div>
      </section>

      {/* Simple Transfer Ledger */}
      <section className="rounded-2xl border border-[#45564E] bg-[#2B3631] p-4">
        <h2 className="font-cairo font-bold text-sm sm:text-base text-[#F5EFE4] mb-3">ملخص الصفقات</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="border-b border-[#E2D6BE]/15 font-cairo text-[#9EB0A6]">
              <tr>
                <th className="py-2 pl-3">المركز</th>
                <th className="py-2 pl-3">النجم</th>
                <th className="py-2 pl-3">المشتري</th>
                <th className="py-2 pl-3">السعر</th>
                <th className="py-2">البديل (0M)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3A4942] font-tajawal">
              {outcomes.map((o) => {
                const winName = o.winnerIndex === 0 ? p1.name : p2.name;
                return (
                  <tr key={o.roundIndex}>
                    <td className="py-2.5 pl-3 text-[#BAC9C1] whitespace-nowrap">{o.slot.labelAr}</td>
                    <td className="py-2.5 pl-3 font-cairo font-bold text-[#F5EFE4] whitespace-nowrap">
                      {o.auctionPlayer.nameAr}
                    </td>
                    <td className="py-2.5 pl-3 text-[#E2D6BE] whitespace-nowrap">{winName}</td>
                    <td className="py-2.5 pl-3 font-cairo font-bold tabular-nums text-[#F5EFE4] whitespace-nowrap">
                      {o.winningPrice === 0 ? '0M' : `${o.winningPrice}M`}
                    </td>
                    <td className="py-2.5 text-[#C9D2CC] whitespace-nowrap">{o.altPlayer.nameAr}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {inspected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 animate-subtle-fade"
          role="dialog"
          aria-modal="true"
          onClick={() => setInspected(null)}
        >
          <div className="relative w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setInspected(null)}
              aria-label="إغلاق"
              className="absolute left-2.5 top-2.5 z-20 h-9 w-9 inline-flex items-center justify-center rounded-full bg-black/65 border border-[#E2D6BE]/40 text-[#F5EFE4] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <PlayerRevealCard
              player={inspected.player}
              priceTag={inspected.isFree ? 'ببلاش · 0M' : `${inspected.price}M`}
              tone={inspected.isFree ? 'olive' : 'beige'}
            />
          </div>
        </div>
      )}
    </div>
  );
}
