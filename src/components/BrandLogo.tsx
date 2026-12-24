import { useId } from 'react';

interface BrandLogoProps {
  variant?: 'compact' | 'hero' | 'emblem';
  className?: string;
}

/**
 * Signature squircle app-icon logo for "ملعبي":
 * Bold, rounded monoline geometric Arabic wordmark in crisp cream over cool olive,
 * anchored by a single warm terracotta dot under the "ب" — inspired by clean modern Arabic icons.
 */
export function BrandLogo({ variant = 'compact', className = '' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `malabi-bg-${uid}`;
  const sheenId = `malabi-sheen-${uid}`;
  const iconSize = variant === 'hero' ? 68 : variant === 'emblem' ? 76 : 34;

  const mark = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="شعار ملعبي"
      role="img"
      className="shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)]"
    >
      <defs>
        <linearGradient id={bgId} x1="12" y1="8" x2="108" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3E5048" />
          <stop offset="52%" stopColor="#2E3B35" />
          <stop offset="100%" stopColor="#212B26" />
        </linearGradient>
        <radialGradient id={sheenId} cx="0.28" cy="0.18" r="0.72">
          <stop offset="0%" stopColor="#E2D6BE" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#E2D6BE" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Rounded squircle app tile */}
      <rect x="2" y="2" width="116" height="116" rx="30" fill={`url(#${bgId})`} />
      <rect x="2" y="2" width="116" height="116" rx="30" fill={`url(#${sheenId})`} />
      <rect
        x="3"
        y="3"
        width="114"
        height="114"
        rx="29"
        fill="none"
        stroke="#E2D6BE"
        strokeOpacity="0.22"
        strokeWidth="1.6"
      />

      {/* Rounded geometric Arabic wordmark: م ل ع ب ي */}
      <g transform="translate(3, 0)">
        {/* Shared connected baseline (from م to ي) */}
        <path
          d="M 92 63 L 24 63"
          stroke="#F6F2E9"
          strokeWidth="7.2"
          strokeLinecap="round"
        />

        {/* م — right rounded initial loop */}
        <circle
          cx="92.5"
          cy="55.8"
          r="6.2"
          fill="none"
          stroke="#F6F2E9"
          strokeWidth="6.4"
        />

        {/* ل — tall rounded vertical stem */}
        <path
          d="M 75.5 63 L 75.5 31"
          stroke="#F6F2E9"
          strokeWidth="7.4"
          strokeLinecap="round"
        />

        {/* ع — medial geometric inverted-trapezoid eye */}
        <path
          d="M 60.5 61.5 L 64 47.5 L 48 47.5 L 51.5 61.5"
          fill="none"
          stroke="#F6F2E9"
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* ب — short medial upright tooth */}
        <path
          d="M 38.5 63 L 38.5 49"
          stroke="#F6F2E9"
          strokeWidth="7.2"
          strokeLinecap="round"
        />

        {/* ي — final Kufic rounded return-hook */}
        <path
          d="M 24 63 C 17 63, 15.5 66, 15.5 69.5 C 15.5 73.5, 19 75.5, 24.5 75.5 L 27.5 75.5"
          fill="none"
          stroke="#F6F2E9"
          strokeWidth="6.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Two crisp cream dots underneath ي */}
        <circle cx="19.5" cy="86" r="2.7" fill="#F6F2E9" />
        <circle cx="26.5" cy="86" r="2.7" fill="#F6F2E9" />

        {/* Single signature warm terracotta accent dot underneath ب */}
        <circle cx="40.5" cy="77.5" r="4.9" fill="#E0784D" />
      </g>
    </svg>
  );

  if (variant === 'emblem') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{mark}</div>;
  }

  if (variant === 'hero') {
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        {mark}
        <div className="leading-none">
          <span className="font-cairo font-extrabold text-3xl sm:text-4xl tracking-tight text-[#F5EFE4] block">
            ملعبي
          </span>
          <span className="font-tajawal text-xs text-[#BAC9C1] mt-1.5 block">
            مزاد كرة القدم 1 ضد 1
          </span>
        </div>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      {mark}
      <span className="font-cairo font-extrabold text-xl tracking-tight text-[#F5EFE4] leading-none">
        ملعبي
      </span>
    </span>
  );
}
