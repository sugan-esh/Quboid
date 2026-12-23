import type { IndustryItem } from '../data/industries'

interface IndustryMotifProps {
  motif: IndustryItem['motif']
  accent: IndustryItem['accent']
}

/**
 * Restrained custom abstract SVG geometry for each industry card.
 * Keeps visuals brand-coherent without generic stock photography.
 */
export function IndustryMotif({ motif, accent }: IndustryMotifProps) {
  const stroke = {
    blue: '#4DA3FF',
    cyan: '#00D4FF',
    violet: '#A694FF',
  }[accent]

  return (
    <svg
      viewBox="0 0 180 72"
      fill="none"
      className="h-full w-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
      aria-hidden="true"
    >
      {motif === 'pulse' && (
        <>
          <path
            d="M8 42 H44 L58 20 L74 56 L92 14 L110 46 L124 34 H172"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="92" cy="14" r="3" fill={stroke} />
          <line x1="8" y1="60" x2="172" y2="60" stroke={stroke} strokeOpacity="0.18" />
        </>
      )}
      {motif === 'grid' && (
        <>
          {[22, 58, 94, 130].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y={14 + (idx % 2) * 8}
              width="26"
              height="26"
              rx="5"
              stroke={stroke}
              strokeOpacity={0.35 + idx * 0.16}
              strokeWidth="1.3"
              fill={idx === 2 ? stroke : 'none'}
              fillOpacity="0.15"
            />
          ))}
        </>
      )}
      {motif === 'ledger' && (
        <>
          {[16, 32, 48].map((y, idx) => (
            <g key={y}>
              <rect
                x="14"
                y={y}
                width={90 + idx * 24}
                height="8"
                rx="4"
                fill={stroke}
                fillOpacity={0.14 + idx * 0.12}
              />
              <circle cx="158" cy={y + 4} r="3" fill={stroke} fillOpacity="0.65" />
            </g>
          ))}
        </>
      )}
      {motif === 'nodes' && (
        <>
          <path
            d="M28 50 L68 20 L114 44 L154 18"
            stroke={stroke}
            strokeOpacity="0.45"
            strokeWidth="1.3"
          />
          <path
            d="M28 24 L68 20 L114 44 L154 54"
            stroke={stroke}
            strokeOpacity="0.22"
            strokeWidth="1.1"
            strokeDasharray="3 4"
          />
          {[
            [28, 50],
            [68, 20],
            [114, 44],
            [154, 18],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4.5" fill="#080D1B" stroke={stroke} strokeWidth="1.6" />
          ))}
        </>
      )}
      {motif === 'gears' && (
        <>
          <polygon
            points="54,14 78,28 78,48 54,62 30,48 30,28"
            stroke={stroke}
            strokeOpacity="0.55"
            strokeWidth="1.4"
            fill={stroke}
            fillOpacity="0.08"
          />
          <polygon
            points="106,18 126,30 126,46 106,58 86,46 86,30"
            stroke={stroke}
            strokeOpacity="0.8"
            strokeWidth="1.4"
          />
          <circle cx="54" cy="38" r="5" fill={stroke} fillOpacity="0.65" />
          <circle cx="106" cy="38" r="4" fill="#F5F7FF" fillOpacity="0.7" />
        </>
      )}
      {motif === 'route' && (
        <>
          <path
            d="M16 54 C54 54, 54 20, 92 20 C128 20, 128 48, 164 48"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="5 5"
          />
          <circle cx="16" cy="54" r="4.5" fill={stroke} />
          <circle cx="92" cy="20" r="4.5" fill="#080D1B" stroke={stroke} strokeWidth="1.8" />
          <circle cx="164" cy="48" r="4.5" fill="#F5F7FF" />
        </>
      )}
      {motif === 'blocks' && (
        <>
          <rect x="20" y="34" width="24" height="28" rx="3" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.3" />
          <rect
            x="52"
            y="18"
            width="28"
            height="44"
            rx="3"
            stroke={stroke}
            strokeWidth="1.4"
            fill={stroke}
            fillOpacity="0.14"
          />
          <rect x="88" y="26" width="26" height="36" rx="3" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.3" />
          <rect x="122" y="12" width="30" height="50" rx="3" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.3" />
        </>
      )}
      {motif === 'orbit' && (
        <>
          <ellipse cx="90" cy="36" rx="64" ry="18" stroke={stroke} strokeOpacity="0.38" strokeWidth="1.3" />
          <ellipse
            cx="90"
            cy="36"
            rx="38"
            ry="26"
            stroke={stroke}
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle cx="90" cy="36" r="6" fill={stroke} fillOpacity="0.85" />
          <circle cx="154" cy="36" r="3" fill="#F5F7FF" />
        </>
      )}
    </svg>
  )
}
