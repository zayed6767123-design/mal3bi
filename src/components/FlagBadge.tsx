interface FlagBadgeProps {
  code: string;
  label?: string;
}

/** Compact crisp ISO flag badge rendered via inline SVG (zero broken OS emoji flags) */
export function FlagBadge({ code, label }: FlagBadgeProps) {
  const upper = code.toUpperCase();
  const title = label || upper;

  const renderStripes = () => {
    switch (upper) {
      case 'JO':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#111111" />
            <rect width="24" height="5.4" y="5.3" fill="#F5F5F5" />
            <rect width="24" height="5.3" y="10.7" fill="#007A3D" />
            <polygon points="0,0 10,8 0,16" fill="#CE1126" />
            <circle cx="3.3" cy="8" r="1.2" fill="#FFFFFF" />
          </>
        );
      case 'PS':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#111111" />
            <rect width="24" height="5.4" y="5.3" fill="#F5F5F5" />
            <rect width="24" height="5.3" y="10.7" fill="#007A3D" />
            <polygon points="0,0 10,8 0,16" fill="#CE1126" />
          </>
        );
      case 'SA':
        return (
          <>
            <rect width="24" height="16" fill="#006C35" />
            <rect x="5" y="6.2" width="14" height="1.5" rx="0.7" fill="#FFFFFF" opacity="0.9" />
            <rect x="7" y="9.8" width="10" height="1.1" rx="0.5" fill="#FFFFFF" opacity="0.85" />
          </>
        );
      case 'EG':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#CE1126" />
            <rect width="24" height="5.4" y="5.3" fill="#F5F5F5" />
            <rect width="24" height="5.3" y="10.7" fill="#111111" />
            <circle cx="12" cy="8" r="1.4" fill="#C09300" />
          </>
        );
      case 'MA':
        return (
          <>
            <rect width="24" height="16" fill="#C1272D" />
            <polygon points="12,4.5 13.4,8.6 17.6,8.6 14.2,11 15.5,14.8 12,12.4 8.5,14.8 9.8,11 6.4,8.6 10.6,8.6" fill="none" stroke="#006233" strokeWidth="1.2" />
          </>
        );
      case 'DZ':
        return (
          <>
            <rect width="12" height="16" x="0" fill="#006233" />
            <rect width="12" height="16" x="12" fill="#F5F5F5" />
            <circle cx="12" cy="8" r="3.4" fill="#D21034" />
            <circle cx="13" cy="8" r="2.7" fill="#F5F5F5" />
          </>
        );
      case 'TN':
        return (
          <>
            <rect width="24" height="16" fill="#E70013" />
            <circle cx="12" cy="8" r="4.2" fill="#FFFFFF" />
            <circle cx="12" cy="8" r="2.6" fill="#E70013" />
            <circle cx="12.7" cy="8" r="2.1" fill="#FFFFFF" />
          </>
        );
      case 'QA':
        return (
          <>
            <rect width="24" height="16" fill="#8A1538" />
            <polygon points="0,0 7,0 9,1.3 7,2.6 9,4 7,5.3 9,6.6 7,8 9,9.3 7,10.6 9,12 7,13.3 9,14.6 7,16 0,16" fill="#FFFFFF" />
          </>
        );
      case 'AE':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#00732F" />
            <rect width="24" height="5.4" y="5.3" fill="#F5F5F5" />
            <rect width="24" height="5.3" y="10.7" fill="#111111" />
            <rect width="6.5" height="16" x="0" fill="#FF0000" />
          </>
        );
      case 'FR':
        return (
          <>
            <rect width="8" height="16" x="0" fill="#002395" />
            <rect width="8" height="16" x="8" fill="#F5F5F5" />
            <rect width="8" height="16" x="16" fill="#ED2939" />
          </>
        );
      case 'ES':
        return (
          <>
            <rect width="24" height="4" y="0" fill="#AA151B" />
            <rect width="24" height="8" y="4" fill="#F1BF00" />
            <rect width="24" height="4" y="12" fill="#AA151B" />
          </>
        );
      case 'BR':
        return (
          <>
            <rect width="24" height="16" fill="#009739" />
            <polygon points="12,2.2 21,8 12,13.8 3,8" fill="#FEDD00" />
            <circle cx="12" cy="8" r="3" fill="#012169" />
          </>
        );
      case 'AR':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#74ACDF" />
            <rect width="24" height="5.4" y="5.3" fill="#F5F5F5" />
            <rect width="24" height="5.3" y="10.7" fill="#74ACDF" />
            <circle cx="12" cy="8" r="1.6" fill="#F6B40E" />
          </>
        );
      case 'PT':
        return (
          <>
            <rect width="9.5" height="16" x="0" fill="#006600" />
            <rect width="14.5" height="16" x="9.5" fill="#FF0000" />
            <circle cx="9.5" cy="8" r="2.6" fill="#FFCC00" />
          </>
        );
      case 'DE':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#111111" />
            <rect width="24" height="5.4" y="5.3" fill="#DD0000" />
            <rect width="24" height="5.3" y="10.7" fill="#FFCE00" />
          </>
        );
      case 'IT':
        return (
          <>
            <rect width="8" height="16" x="0" fill="#009246" />
            <rect width="8" height="16" x="8" fill="#F5F5F5" />
            <rect width="8" height="16" x="16" fill="#CE2B37" />
          </>
        );
      case 'NL':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#AE1C28" />
            <rect width="24" height="5.4" y="5.3" fill="#F5F5F5" />
            <rect width="24" height="5.3" y="10.7" fill="#21468B" />
          </>
        );
      case 'BE':
        return (
          <>
            <rect width="8" height="16" x="0" fill="#111111" />
            <rect width="8" height="16" x="8" fill="#FAE042" />
            <rect width="8" height="16" x="16" fill="#ED2939" />
          </>
        );
      case 'GB':
        return (
          <>
            <rect width="24" height="16" fill="#012169" />
            <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="2.8" />
            <path d="M12,0 L12,16 M0,8 L24,8" stroke="#FFFFFF" strokeWidth="4.2" />
            <path d="M12,0 L12,16 M0,8 L24,8" stroke="#C8102E" strokeWidth="2.2" />
          </>
        );
      case 'SN':
        return (
          <>
            <rect width="8" height="16" x="0" fill="#00853F" />
            <rect width="8" height="16" x="8" fill="#FDEF42" />
            <rect width="8" height="16" x="16" fill="#E31B23" />
          </>
        );
      case 'CI':
        return (
          <>
            <rect width="8" height="16" x="0" fill="#F77F00" />
            <rect width="8" height="16" x="8" fill="#F5F5F5" />
            <rect width="8" height="16" x="16" fill="#009E60" />
          </>
        );
      case 'NG':
        return (
          <>
            <rect width="8" height="16" x="0" fill="#008751" />
            <rect width="8" height="16" x="8" fill="#F5F5F5" />
            <rect width="8" height="16" x="16" fill="#008751" />
          </>
        );
      case 'NO':
        return (
          <>
            <rect width="24" height="16" fill="#BA0C2F" />
            <path d="M8,0 L8,16 M0,8 L24,8" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M8,0 L8,16 M0,8 L24,8" stroke="#00205B" strokeWidth="2" />
          </>
        );
      case 'HR':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#FF0000" />
            <rect width="24" height="5.4" y="5.3" fill="#F5F5F5" />
            <rect width="24" height="5.3" y="10.7" fill="#171796" />
          </>
        );
      case 'UY':
        return (
          <>
            <rect width="24" height="16" fill="#F5F5F5" />
            <rect width="24" height="2" y="2.2" fill="#0038A8" />
            <rect width="24" height="2" y="6.4" fill="#0038A8" />
            <rect width="24" height="2" y="10.6" fill="#0038A8" />
            <circle cx="4.5" cy="4.2" r="2.2" fill="#FCD116" />
          </>
        );
      case 'PL':
        return (
          <>
            <rect width="24" height="8" y="0" fill="#F5F5F5" />
            <rect width="24" height="8" y="8" fill="#DC143C" />
          </>
        );
      case 'TR':
        return (
          <>
            <rect width="24" height="16" fill="#E30A17" />
            <circle cx="10.5" cy="8" r="3.8" fill="#FFFFFF" />
            <circle cx="11.6" cy="8" r="3" fill="#E30A17" />
          </>
        );
      case 'KR':
        return (
          <>
            <rect width="24" height="16" fill="#F5F5F5" />
            <circle cx="12" cy="8" r="3.6" fill="#CD2E3A" />
            <path d="M8.4,8 A3.6,3.6 0 0,0 15.6,8 Z" fill="#0047A0" />
          </>
        );
      case 'JP':
        return (
          <>
            <rect width="24" height="16" fill="#F5F5F5" />
            <circle cx="12" cy="8" r="4" fill="#BC002D" />
          </>
        );
      case 'RS':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#C6363C" />
            <rect width="24" height="5.4" y="5.3" fill="#0C4076" />
            <rect width="24" height="5.3" y="10.7" fill="#F5F5F5" />
          </>
        );
      case 'CH':
        return (
          <>
            <rect width="24" height="16" fill="#DA291C" />
            <rect x="10.5" y="3.5" width="3" height="9" fill="#FFFFFF" />
            <rect x="7.5" y="6.5" width="9" height="3" fill="#FFFFFF" />
          </>
        );
      case 'SE':
        return (
          <>
            <rect width="24" height="16" fill="#006AA7" />
            <path d="M8,0 L8,16 M0,8 L24,8" stroke="#FECC00" strokeWidth="3" />
          </>
        );
      case 'CO':
        return (
          <>
            <rect width="24" height="8" y="0" fill="#FCD116" />
            <rect width="24" height="4" y="8" fill="#003893" />
            <rect width="24" height="4" y="12" fill="#CE1126" />
          </>
        );
      case 'US':
        return (
          <>
            <rect width="24" height="16" fill="#B22234" />
            <rect width="24" height="2" y="2" fill="#FFFFFF" />
            <rect width="24" height="2" y="6" fill="#FFFFFF" />
            <rect width="24" height="2" y="10" fill="#FFFFFF" />
            <rect width="10" height="8.5" fill="#3C3B6E" />
          </>
        );
      case 'CA':
        return (
          <>
            <rect width="6" height="16" x="0" fill="#D80621" />
            <rect width="12" height="16" x="6" fill="#FFFFFF" />
            <rect width="6" height="16" x="18" fill="#D80621" />
            <circle cx="12" cy="8" r="2.2" fill="#D80621" />
          </>
        );
      case 'UA':
        return (
          <>
            <rect width="24" height="8" y="0" fill="#005BBB" />
            <rect width="24" height="8" y="8" fill="#FFD500" />
          </>
        );
      case 'GE':
        return (
          <>
            <rect width="24" height="16" fill="#FFFFFF" />
            <path d="M12,0 L12,16 M0,8 L24,8" stroke="#FF0000" strokeWidth="3.2" />
          </>
        );
      case 'SI':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#FFFFFF" />
            <rect width="24" height="5.4" y="5.3" fill="#005CE6" />
            <rect width="24" height="5.3" y="10.7" fill="#ED1C24" />
          </>
        );
      case 'AT':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#ED2939" />
            <rect width="24" height="5.4" y="5.3" fill="#FFFFFF" />
            <rect width="24" height="5.3" y="10.7" fill="#ED2939" />
          </>
        );
      case 'CM':
        return (
          <>
            <rect width="8" height="16" x="0" fill="#007A5E" />
            <rect width="8" height="16" x="8" fill="#CE1126" />
            <rect width="8" height="16" x="16" fill="#FCD116" />
          </>
        );
      case 'HU':
        return (
          <>
            <rect width="24" height="5.3" y="0" fill="#CE2939" />
            <rect width="24" height="5.4" y="5.3" fill="#FFFFFF" />
            <rect width="24" height="5.3" y="10.7" fill="#477050" />
          </>
        );
      case 'EC':
        return (
          <>
            <rect width="24" height="8" y="0" fill="#FFD100" />
            <rect width="24" height="4" y="8" fill="#0072CE" />
            <rect width="24" height="4" y="12" fill="#EF3340" />
          </>
        );
      case 'GN':
        return (
          <>
            <rect width="8" height="16" x="0" fill="#CE1126" />
            <rect width="8" height="16" x="8" fill="#FCD116" />
            <rect width="8" height="16" x="16" fill="#009460" />
          </>
        );
      case 'TG':
        return (
          <>
            <rect width="24" height="16" fill="#006A4E" />
            <rect width="24" height="3.2" y="3.2" fill="#FFCE00" />
            <rect width="24" height="3.2" y="9.6" fill="#FFCE00" />
            <rect width="9" height="9.6" fill="#D21034" />
          </>
        );
      default:
        return (
          <>
            <rect width="24" height="16" fill="#2C3C32" />
            <text x="12" y="11" textAnchor="middle" fill="#E5CB85" fontSize="8" fontFamily="Cairo, sans-serif" fontWeight="700">
              {upper.slice(0, 2)}
            </text>
          </>
        );
    }
  };

  return (
    <svg
      width="20"
      height="13"
      viewBox="0 0 24 16"
      role="img"
      aria-label={title}
      className="inline-block rounded-[2px] ring-1 ring-white/15 shrink-0 align-middle"
    >
      {renderStripes()}
    </svg>
  );
}
