import type { DraftPick, FormatMode, Player } from '../types/game';
import { FORMATIONS } from '../types/game';
import { PlayerPortrait } from './PlayerPortrait';

interface PitchViewProps {
  title: string;
  format: FormatMode;
  picks: DraftPick[];
  budgetLeft: number;
  highlightWinner?: boolean;
  onSelectPlayer?: (player: Player, price: number, isFree: boolean) => void;
}

export function PitchView({
  title,
  format,
  picks,
  budgetLeft,
  highlightWinner = false,
  onSelectPlayer,
}: PitchViewProps) {
  const slots = FORMATIONS[format].slots;

  return (
    <section
      className={`rounded-2xl border overflow-hidden bg-[#26302B] ${
        highlightWinner
          ? 'border-[#E2D6BE]/80 shadow-[0_10px_28px_rgba(0,0,0,0.3)]'
          : 'border-[#45564E]'
      }`}
    >
      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 border-b border-[#E2D6BE]/15 bg-[#2C3732]">
        <h3 className="font-cairo font-bold text-sm sm:text-base text-[#F5EFE4] truncate">
          {title}
          {highlightWinner && (
            <span className="mr-1.5 text-[11px] font-semibold text-[#E2D6BE]">· الفائز</span>
          )}
        </h3>
        <div className="text-xs font-cairo font-bold text-[#C9D2CC] tabular-nums whitespace-nowrap shrink-0">
          <span className="text-[#E2D6BE]">{budgetLeft}M</span>
        </div>
      </div>

      <div className="relative w-full aspect-[3/4] max-h-[520px] overflow-hidden bg-[#2A382F]">
        <img
          src="/src/assets/images/pitch_overhead_olive_1798143360950.jpg"
          alt="ملعب كرة قدم زيتي بحدود بيج"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80 saturate-75"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1B231F]/35 via-transparent to-[#1B231F]/45"
          aria-hidden="true"
        />

        {slots.map((slot) => {
          const pick = picks.find((p) => p.slotIndex === slot.index);
          const isSmall = format === '11v11';

          if (!pick) {
            return (
              <div
                key={slot.index}
                style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  className={`${
                    isSmall ? 'h-8 w-8 text-[9px]' : 'h-10 w-10 text-[10px]'
                  } rounded-full border border-dashed border-[#E2D6BE]/55 bg-[#1B231F]/65 flex items-center justify-center font-cairo font-semibold text-[#E2D6BE]/85`}
                >
                  {slot.shortAr}
                </div>
              </div>
            );
          }

          const shortName = pick.player.nameAr.split(' ').slice(0, 2).join(' ');

          return (
            <button
              key={slot.index}
              type="button"
              onClick={() => onSelectPlayer?.(pick.player, pick.price, pick.isFree)}
              style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2D6BE] rounded-xl cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95"
              title={`${pick.player.nameAr} (${pick.isFree ? 'ببلاش' : `${pick.price}M`})`}
            >
              <PlayerPortrait
                player={pick.player}
                size="chip"
                className={isSmall ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-11 w-11 sm:h-12 sm:w-12'}
              />
              <span
                className={`mt-0.5 max-w-[82px] sm:max-w-[96px] truncate rounded bg-[#1D2622]/90 px-1.5 py-0.5 font-cairo font-bold text-[#F5EFE4] shadow ring-1 ring-[#E2D6BE]/25 ${
                  isSmall ? 'text-[9px] sm:text-[10px]' : 'text-[10px] sm:text-[11px]'
                }`}
              >
                {shortName}
              </span>
              <span
                className={`font-cairo font-semibold tabular-nums bg-[#2C3732]/95 px-1.5 rounded-b text-[8.5px] sm:text-[9.5px] leading-tight ${
                  pick.isFree ? 'text-[#BAC9C1]' : 'text-[#E2D6BE]'
                }`}
              >
                {pick.isFree ? 'ببلاش' : `${pick.price}M`}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
