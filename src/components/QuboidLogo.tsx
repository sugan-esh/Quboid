import { useId } from 'react'

interface QuboidMarkProps {
  className?: string
  glow?: boolean
}

/**
 * Original geometric cuboid "Q" brand mark for QuboidTech.
 * Built from layered isometric hexagonal faces forming a crisp cuboid Q with a forward diagonal vector tail.
 */
export function QuboidMark({ className = 'h-9 w-9', glow = false }: QuboidMarkProps) {
  const id = useId().replace(/:/g, '')
  const outerGrad = `qb-outer-${id}`
  const faceGrad = `qb-face-${id}`
  const tailGrad = `qb-tail-${id}`

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={outerGrad} x1="10" y1="8" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="52%" stopColor="#087CFF" />
          <stop offset="100%" stopColor="#795CFF" />
        </linearGradient>
        <linearGradient id={faceGrad} x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#795CFF" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={tailGrad} x1="34" y1="36" x2="54" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="100%" stopColor="#087CFF" />
        </linearGradient>
        {glow && (
          <filter id={`qb-glow-${id}`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      <g filter={glow ? `url(#qb-glow-${id})` : undefined}>
        {/* Outer isometric cuboid frame */}
        <polygon
          points="32,7 53,19.2 53,43.8 32,56 11,43.8 11,19.2"
          fill={`url(#${faceGrad})`}
          stroke={`url(#${outerGrad})`}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Subtle top-facet highlight to establish 3D cuboid volume */}
        <polygon
          points="32,7 53,19.2 32,31.5 11,19.2"
          fill="#00D4FF"
          fillOpacity="0.09"
        />

        {/* Inner counter cuboid forming the hollow Q geometry */}
        <polygon
          points="32,18.5 42.5,24.6 42.5,37.8 32,43.9 21.5,37.8 21.5,24.6"
          fill="#080D1B"
          fillOpacity="0.72"
          stroke="#F5F7FF"
          strokeOpacity="0.82"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Isometric depth ribs */}
        <path
          d="M32 7V18.5M53 19.2L42.5 24.6M11 19.2L21.5 24.6"
          stroke="#00D4FF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Signature Q forward vector tail */}
        <path
          d="M36.5 38.5L53.5 54"
          stroke={`url(#${tailGrad})`}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <circle cx="53.5" cy="54" r="2.2" fill="#00D4FF" />

        {/* Central luminous core node */}
        <circle cx="32" cy="31.2" r="2.8" fill="#00D4FF" />
      </g>
    </svg>
  )
}

interface QuboidLogoProps {
  compact?: boolean
  className?: string
}

export function QuboidLogo({ compact = false, className = '' }: QuboidLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <QuboidMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.125rem] font-semibold tracking-tight text-[#F5F7FF]">
            Quboid<span className="text-[#00D4FF]">Tech</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-[0.2em] uppercase text-[#9BA8C7]/85">
            Consulting & Engineering
          </span>
        </span>
      )}
    </span>
  )
}
