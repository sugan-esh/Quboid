import { motion } from 'framer-motion'

/**
 * Abstract architectural layered visual for the "Why QuboidTech" split section.
 * Represents Strategy → Architecture → Engineering → Scale as ascending precision planes.
 */
export function ArchitecturalSplitVisual() {
  const layers = [
    { label: 'BUSINESS STRATEGY', y: 92, color: '#00D4FF', fill: 'rgba(0,212,255,0.12)', delay: 0 },
    { label: 'EXPERIENCE & DESIGN', y: 172, color: '#4DA3FF', fill: 'rgba(8,124,255,0.14)', delay: 0.12 },
    { label: 'SCALABLE ENGINEERING', y: 252, color: '#795CFF', fill: 'rgba(121,92,255,0.14)', delay: 0.24 },
    { label: 'CLOUD & EVOLUTION', y: 332, color: '#00D4FF', fill: 'rgba(0,212,255,0.1)', delay: 0.36 },
  ]

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8" aria-hidden="true">
      {/* Fine internal architectural grid */}
      <div className="bg-grid-fine pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#087CFF]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#795CFF]/20 blur-3xl" />

      <div className="relative flex items-center justify-between pb-4">
        <span className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#9BA8C7]">
          Architecture Stack
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/25 bg-[#00D4FF]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#00D4FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
          Integrated by Design
        </span>
      </div>

      <svg viewBox="0 0 460 440" className="relative mx-auto w-full max-w-[440px]" fill="none">
        <defs>
          <linearGradient id="arch-spine" x1="230" y1="40" x2="230" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#087CFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#795CFF" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Central vertical axis spine */}
        <line
          x1="230"
          y1="38"
          x2="230"
          y2="410"
          stroke="url(#arch-spine)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />

        {/* Ascending isometric planes */}
        {layers.map((layer, index) => (
          <motion.g
            key={layer.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: layer.delay, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Isometric diamond plane */}
            <motion.polygon
              points={`230,${layer.y - 44} 388,${layer.y} 230,${layer.y + 44} 72,${layer.y}`}
              fill={layer.fill}
              stroke={layer.color}
              strokeWidth="1.4"
              strokeOpacity="0.72"
              strokeLinejoin="round"
              animate={{ y: [0, index % 2 === 0 ? -5 : 5, 0] }}
              transition={{ duration: 6 + index * 0.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Inner highlight border */}
            <motion.polygon
              points={`230,${layer.y - 26} 320,${layer.y} 230,${layer.y + 26} 140,${layer.y}`}
              fill="none"
              stroke="#F5F7FF"
              strokeOpacity="0.16"
              strokeWidth="1"
              animate={{ y: [0, index % 2 === 0 ? -5 : 5, 0] }}
              transition={{ duration: 6 + index * 0.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Axis node */}
            <motion.circle
              cx="230"
              cy={layer.y}
              r="5"
              fill="#080D1B"
              stroke={layer.color}
              strokeWidth="2"
              animate={{ y: [0, index % 2 === 0 ? -5 : 5, 0] }}
              transition={{ duration: 6 + index * 0.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.g>
        ))}

        {/* Corner framing coordinates */}
        <text x="16" y="34" fill="#9BA8C7" fillOpacity="0.55" fontSize="10" fontFamily="Space Grotesk, sans-serif">
          01 // VISION
        </text>
        <text x="348" y="424" fill="#9BA8C7" fillOpacity="0.55" fontSize="10" fontFamily="Space Grotesk, sans-serif">
          04 // EXECUTION
        </text>
      </svg>

      {/* Bottom legend strip */}
      <div className="relative mt-4 grid grid-cols-2 gap-3 border-t border-white/8 pt-5 sm:grid-cols-4">
        {[
          { num: '01', name: 'Strategy' },
          { num: '02', name: 'Design' },
          { num: '03', name: 'Engineering' },
          { num: '04', name: 'Evolution' },
        ].map((step) => (
          <div key={step.num} className="text-center sm:text-left">
            <div className="font-display text-xs font-semibold text-[#00D4FF]">{step.num}</div>
            <div className="mt-0.5 text-xs text-[#9BA8C7]">{step.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
