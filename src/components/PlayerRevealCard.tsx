import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Player } from '../types/game';
import { FlagBadge } from './FlagBadge';
import { PlayerPortrait } from './PlayerPortrait';

interface PlayerRevealCardProps {
  player: Player;
  badgeText?: string;
  priceTag?: string;
  tone?: 'beige' | 'terracotta' | 'olive';
  compact?: boolean;
  defaultShowBio?: boolean;
}

/**
 * Clean, mobile-first player card:
 * Unobstructed full portrait frame above (never overlapped by text or dark scrims),
 * scannable Arabic + English names, club/league/previous club, and collapsible bio for tight phone screens.
 */
export function PlayerRevealCard({
  player,
  badgeText,
  priceTag,
  tone = 'beige',
  compact = false,
  defaultShowBio = false,
}: PlayerRevealCardProps) {
  const [showBio, setShowBio] = useState(defaultShowBio);

  const borderClass =
    tone === 'terracotta'
      ? 'border-[#E0784D]/60 bg-[#2A3530]'
      : tone === 'beige'
        ? 'border-[#E2D6BE]/38 bg-[#2A3530]'
        : 'border-[#5A6D64]/55 bg-[#2A3530]';

  const priceColorClass =
    tone === 'terracotta' ? 'text-[#F09A78]' : 'text-[#E2D6BE]';

  return (
    <article
      className={`animate-card-reveal relative overflow-hidden rounded-2xl border ${borderClass} shadow-[0_12px_32px_rgba(0,0,0,0.28)]`}
    >
      {/* Clean Top Metadata Strip (outside the photo frame so zero face obstruction) */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#232C28] border-b border-[#E2D6BE]/12 text-xs font-cairo font-bold">
        <span className="text-[#F5EFE4] truncate">
          {badgeText || player.subPosition}
          {player.retired && ' · معتزل'}
        </span>
        <span className={`${priceColorClass} tabular-nums whitespace-nowrap shrink-0`}>
          {priceTag ? priceTag : `#${player.shirtNumber}`}
        </span>
      </div>

      {/* Unobstructed Full-Face Portrait Stage */}
      <div className={`relative w-full ${compact ? 'h-52 sm:h-60' : 'h-60 sm:h-76'}`}>
        <PlayerPortrait key={player.id} player={player} size="hero" className="h-full w-full" />
      </div>

      {/* Name + Details Cleanly Below Photo */}
      <div className={compact ? 'p-3 space-y-2' : 'p-3.5 sm:p-4 space-y-2.5'}>
        <div className="text-right space-y-0.5 border-b border-[#E2D6BE]/15 pb-2">
          <h3
            className={`font-cairo font-extrabold leading-tight text-[#F7F3EB] ${
              compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {player.nameAr}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-[#E2D6BE] font-tajawal">
            <span dir="ltr" className="truncate">
              {player.nameEn}
            </span>
            <span aria-hidden="true" className="text-[#93A79D]">
              ·
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
              <FlagBadge code={player.nationalityCode} label={player.nationalityAr} />
              <span>{player.nationalityAr}</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-x-reverse divide-[#E2D6BE]/15 text-center">
          <div className="px-1.5 min-w-0">
            <div className="text-[11px] text-[#9EB0A6] font-tajawal mb-0.5">النادي</div>
            <div className="font-cairo font-bold text-xs text-[#F2EDE3] leading-snug truncate">
              {player.clubAr}
            </div>
          </div>
          <div className="px-1.5 min-w-0">
            <div className="text-[11px] text-[#9EB0A6] font-tajawal mb-0.5">الدوري</div>
            <div className="font-cairo font-bold text-xs text-[#E2D6BE] leading-snug truncate">
              {player.leagueAr}
            </div>
          </div>
          <div className="px-1.5 min-w-0">
            <div className="text-[11px] text-[#9EB0A6] font-tajawal mb-0.5">السابق</div>
            <div className="font-cairo font-bold text-xs text-[#C9D2CC] leading-snug truncate">
              {player.previousClubAr}
            </div>
          </div>
        </div>

        {/* Collapsible bio on mobile to avoid unnecessary scrolling */}
        <div className="pt-1 border-t border-[#E2D6BE]/12">
          <div className="flex items-center justify-between gap-2 text-xs font-tajawal">
            <span className="text-[#E2D6BE] font-semibold truncate">{player.subPosition}</span>
            <button
              type="button"
              onClick={() => setShowBio((v) => !v)}
              className="inline-flex items-center gap-1 text-[#BAC9C1] hover:text-[#F5EFE4] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{showBio ? 'إخفاء النبذة' : 'نبذة عن اللاعب'}</span>
              {showBio ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
          {showBio && (
            <p className="mt-1.5 text-xs sm:text-sm text-[#CFD9D3] font-tajawal leading-relaxed animate-subtle-fade">
              {player.summaryAr}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
