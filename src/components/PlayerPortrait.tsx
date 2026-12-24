import { useEffect, useRef, useState } from 'react';
import type { Player } from '../types/game';
import { usePlayerPhoto } from '../utils/photoService';

interface PlayerPortraitProps {
  player: Player;
  size?: 'hero' | 'compact' | 'chip';
  className?: string;
}

function getContrastInk(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#F2EDE3';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#1B231F' : '#F7F3EB';
}

/**
 * Displays verified real player portraits (Wikimedia 500px thumbnails).
 * Detects already-cached images synchronously so portraits never stay hidden after switching cards.
 */
export function PlayerPortrait({ player, size = 'hero', className = '' }: PlayerPortraitProps) {
  const photoUrl = usePlayerPhoto(player);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [photoUrl, player.id]);

  const ink = getContrastInk(player.kitPrimary);
  const showRealPhoto = Boolean(photoUrl && !imgFailed);

  if (size === 'chip') {
    return (
      <div
        className={`relative overflow-hidden rounded-full bg-[#2C3732] ring-2 ring-[#E2D6BE]/85 shrink-0 ${className}`}
      >
        <div
          className="absolute inset-0 flex items-center justify-center font-cairo font-extrabold text-xs tabular-nums"
          style={{ backgroundColor: player.kitPrimary, color: ink }}
        >
          {player.shirtNumber}
        </div>
        {showRealPhoto && (
          <img
            ref={imgRef}
            src={photoUrl!}
            alt={player.nameAr}
            referrerPolicy="no-referrer"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-[50%_18%] transition-opacity duration-200 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1B2420] ${className}`}>
      {/* Fallback Jersey Visual */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
          showRealPhoto && imgLoaded ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background: `radial-gradient(circle at 50% 35%, ${player.kitPrimary}44 0%, #232C28 70%, #1B231F 100%)`,
        }}
      >
        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E2D6BE]/35 font-cairo text-2xl font-extrabold tabular-nums shadow-lg"
          style={{ backgroundColor: player.kitPrimary, color: ink }}
        >
          {player.shirtNumber}
        </div>
      </div>

      {/* Real Verified Player Photo: full image preserved with matching blurred ambient backdrop */}
      {showRealPhoto && (
        <>
          <img
            src={photoUrl!}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center blur-2xl scale-110 transition-opacity duration-300 ${
              imgLoaded ? 'opacity-40' : 'opacity-0'
            }`}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[#1B2420]/35"
            aria-hidden="true"
          />
          <img
            ref={imgRef}
            src={photoUrl!}
            alt={`${player.nameAr} - ${player.nameEn}`}
            referrerPolicy="no-referrer"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className={`relative z-10 h-full w-full object-contain object-center transition-opacity duration-250 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      )}
    </div>
  );
}
