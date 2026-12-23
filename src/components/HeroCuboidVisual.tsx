import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * Signature interactive 3D-inspired cuboid / "Q" visual for QuboidTech.
 * Features layered isometric cuboids, floating satellite cubes, connected digital nodes,
 * animated circuit pulses, atmospheric blue/cyan/violet lighting, and subtle mouse parallax.
 */
export function HeroCuboidVisual() {
  const containerRef = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const smoothX = useSpring(rawX, { stiffness: 75, damping: 22, mass: 0.6 })
  const smoothY = useSpring(rawY, { stiffness: 75, damping: 22, mass: 0.6 })

  const coreRotateY = useTransform(smoothX, [-1, 1], [-10, 10])
  const coreRotateX = useTransform(smoothY, [-1, 1], [8, -8])
  const layerFarX = useTransform(smoothX, [-1, 1], [-14, 14])
  const layerFarY = useTransform(smoothY, [-1, 1], [-12, 12])
  const layerNearX = useTransform(smoothX, [-1, 1], [16, -16])
  const layerNearY = useTransform(smoothY, [-1, 1], [14, -14])

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1
    rawX.set(x)
    rawY.set(y)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto aspect-square w-full max-w-[540px] select-none [perspective:1200px]"
      aria-hidden="true"
    >
      {/* Volumetric ambient glow backdrop */}
      <div className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_48%_46%,rgba(8,124,255,0.34)_0%,rgba(0,212,255,0.14)_36%,rgba(121,92,255,0.12)_60%,transparent_76%)] blur-2xl" />

      {/* Outer orbital ring system */}
      <motion.div
        style={{ x: layerFarX, y: layerFarY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <svg viewBox="0 0 540 540" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="qb-ring-grad" x1="0" y1="0" x2="540" y2="540" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#087CFF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#795CFF" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Architectural hairline rings */}
          <circle
            cx="270"
            cy="270"
            r="238"
            fill="none"
            stroke="url(#qb-ring-grad)"
            strokeWidth="1"
            strokeDasharray="6 10"
            className="animate-slow-orbit origin-[270px_270px]"
          />
          <circle
            cx="270"
            cy="270"
            r="192"
            fill="none"
            stroke="#9BA8C7"
            strokeOpacity="0.12"
            strokeWidth="1"
          />

          {/* Isometric circuit connectors fanning out from core */}
          <g strokeLinecap="round" fill="none">
            <path
              d="M148 168 L98 140 L76 140"
              stroke="#00D4FF"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <path
              d="M148 168 L98 140 L76 140"
              stroke="#00D4FF"
              strokeWidth="1.6"
              className="animate-pulse-line"
            />

            <path
              d="M390 158 L446 126 L468 126"
              stroke="#795CFF"
              strokeOpacity="0.34"
              strokeWidth="1.2"
            />
            <path
              d="M390 158 L446 126 L468 126"
              stroke="#A694FF"
              strokeWidth="1.6"
              className="animate-pulse-line"
              style={{ animationDelay: '1.6s' }}
            />

            <path
              d="M134 344 L82 374 L60 374"
              stroke="#087CFF"
              strokeOpacity="0.3"
              strokeWidth="1.2"
            />
            <path
              d="M134 344 L82 374 L60 374"
              stroke="#00D4FF"
              strokeWidth="1.6"
              className="animate-pulse-line"
              style={{ animationDelay: '3s' }}
            />

            <path
              d="M402 362 L448 388 L472 388"
              stroke="#00D4FF"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <path
              d="M402 362 L448 388 L472 388"
              stroke="#00D4FF"
              strokeWidth="1.6"
              className="animate-pulse-line"
              style={{ animationDelay: '2.2s' }}
            />
          </g>

          {/* Terminal circuit nodes */}
          <circle cx="76" cy="140" r="4" fill="#080D1B" stroke="#00D4FF" strokeWidth="1.8" />
          <circle cx="468" cy="126" r="4" fill="#080D1B" stroke="#A694FF" strokeWidth="1.8" />
          <circle cx="60" cy="374" r="3.8" fill="#080D1B" stroke="#087CFF" strokeWidth="1.8" />
          <circle cx="472" cy="388" r="4" fill="#080D1B" stroke="#00D4FF" strokeWidth="1.8" />
        </svg>
      </motion.div>

      {/* Main 3D tilted geometric Q-Cuboid core */}
      <motion.div
        style={{
          rotateX: coreRotateX,
          rotateY: coreRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex h-full w-full items-center justify-center"
      >
        <motion.svg
          viewBox="0 0 540 540"
          className="h-full w-full drop-shadow-[0_24px_60px_rgba(8,124,255,0.28)]"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <defs>
            <linearGradient id="hc-top" x1="150" y1="90" x2="390" y2="270" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#087CFF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#101B35" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="hc-left" x1="120" y1="185" x2="270" y2="440" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#152852" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#080D1B" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="hc-right" x1="270" y1="185" x2="420" y2="440" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0D2047" stopOpacity="0.84" />
              <stop offset="60%" stopColor="#1A1942" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#080D1B" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="hc-edge" x1="115" y1="100" x2="435" y2="445" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="50%" stopColor="#087CFF" />
              <stop offset="100%" stopColor="#795CFF" />
            </linearGradient>
            <linearGradient id="hc-tail" x1="304" y1="308" x2="452" y2="448" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="60%" stopColor="#087CFF" />
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.95" />
            </linearGradient>
            <filter id="hc-neon" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Back subtle wireframe cube echoing depth */}
          <g opacity="0.28">
            <polygon
              points="270,74 436,170 436,362 270,458 104,362 104,170"
              fill="none"
              stroke="#00D4FF"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </g>

          {/* Main QuboidTech isometric cuboid body */}
          <g>
            {/* Top face */}
            <polygon
              points="270,104 410,185 270,266 130,185"
              fill="url(#hc-top)"
              stroke="url(#hc-edge)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Left face */}
            <polygon
              points="130,185 270,266 270,428 130,347"
              fill="url(#hc-left)"
              stroke="url(#hc-edge)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Right face */}
            <polygon
              points="410,185 270,266 270,428 410,347"
              fill="url(#hc-right)"
              stroke="url(#hc-edge)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />

            {/* Subtle internal grid lines etched on faces */}
            <g stroke="#00D4FF" strokeOpacity="0.16" strokeWidth="0.9">
              <path d="M200 144.5 L340 225.5" />
              <path d="M340 144.5 L200 225.5" />
              <path d="M130 239 L270 320" />
              <path d="M130 293 L270 374" />
              <path d="M200 225.5 L200 387.5" />
              <path d="M410 239 L270 320" />
              <path d="M410 293 L270 374" />
              <path d="M340 225.5 L340 387.5" />
            </g>

            {/* Recessed inner Q aperture creating the unmistakable brand silhouette */}
            <polygon
              points="270,166 355,215 355,317 270,366 185,317 185,215"
              fill="#050A16"
              fillOpacity="0.88"
              stroke="#F5F7FF"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            {/* Glowing inner nested core cuboid */}
            <g className="origin-[270px_266px]">
              <polygon
                points="270,206 322,236 270,266 218,236"
                fill="#00D4FF"
                fillOpacity="0.26"
                stroke="#00D4FF"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <polygon
                points="218,236 270,266 270,326 218,296"
                fill="#087CFF"
                fillOpacity="0.28"
                stroke="#4DA3FF"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <polygon
                points="322,236 270,266 270,326 322,296"
                fill="#795CFF"
                fillOpacity="0.28"
                stroke="#A694FF"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />

              {/* Central pulsing energy node */}
              <circle cx="270" cy="266" r="14" fill="#00D4FF" fillOpacity="0.16" />
              <circle cx="270" cy="266" r="6" fill="#00D4FF" filter="url(#hc-neon)" />
              <circle cx="270" cy="266" r="2.6" fill="#F5F7FF" />
            </g>

            {/* Structural diagonal struts linking outer frame to inner cube */}
            <g stroke="#00D4FF" strokeOpacity="0.38" strokeWidth="1.15">
              <line x1="270" y1="104" x2="270" y2="206" />
              <line x1="130" y1="185" x2="218" y2="236" />
              <line x1="410" y1="185" x2="322" y2="236" />
              <line x1="270" y1="428" x2="270" y2="326" />
            </g>

            {/* Signature glowing Q diagonal tail beam */}
            <g filter="url(#hc-neon)">
              <path
                d="M312 312 L442 436"
                stroke="url(#hc-tail)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M312 312 L442 436"
                stroke="#F5F7FF"
                strokeOpacity="0.72"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
            {/* Glowing tail node */}
            <circle cx="442" cy="436" r="11" fill="#00D4FF" fillOpacity="0.2" />
            <circle cx="442" cy="436" r="5" fill="#00D4FF" />
            <circle cx="442" cy="436" r="2" fill="#F5F7FF" />

            {/* Outer vertex light nodes */}
            {[
              [270, 104, '#00D4FF'],
              [410, 185, '#795CFF'],
              [410, 347, '#00D4FF'],
              [270, 428, '#087CFF'],
              [130, 347, '#00D4FF'],
              [130, 185, '#4DA3FF'],
            ].map(([cx, cy, color], idx) => (
              <g key={idx}>
                <circle cx={cx as number} cy={cy as number} r="6.5" fill={color as string} fillOpacity="0.2" />
                <circle cx={cx as number} cy={cy as number} r="3" fill="#F5F7FF" />
              </g>
            ))}
          </g>
        </motion.svg>
      </motion.div>

      {/* Floating satellite mini-cubes with parallax depth */}
      <motion.div
        style={{ x: layerNearX, y: layerNearY }}
        className="pointer-events-none absolute inset-0"
      >
        {/* Top-left floating cube */}
        <div className="animate-float-slow absolute top-[12%] left-[7%] h-14 w-14 sm:h-16 sm:w-16">
          <MiniCube accent="cyan" />
        </div>

        {/* Top-right floating cube */}
        <div
          className="animate-float-reverse absolute top-[15%] right-[6%] h-12 w-12 sm:h-14 sm:w-14"
          style={{ animationDelay: '0.8s' }}
        >
          <MiniCube accent="violet" />
        </div>

        {/* Bottom-left floating cube */}
        <div
          className="animate-float-reverse absolute bottom-[16%] left-[9%] h-11 w-11 sm:h-13 sm:w-13"
          style={{ animationDelay: '1.5s' }}
        >
          <MiniCube accent="blue" />
        </div>

        {/* Subtle technical status chips echoing enterprise engineering */}
        <div className="glass-panel animate-float-slow absolute top-[8%] right-[14%] hidden items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium text-[#F5F7FF]/90 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
          Cloud-Native Architecture
        </div>

        <div
          className="glass-panel animate-float-reverse absolute bottom-[10%] left-[12%] hidden items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium text-[#F5F7FF]/90 sm:flex"
          style={{ animationDelay: '1.2s' }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#795CFF] shadow-[0_0_8px_#795CFF]" />
          AI & Systems Engineering
        </div>
      </motion.div>
    </div>
  )
}

function MiniCube({ accent }: { accent: 'cyan' | 'blue' | 'violet' }) {
  const palette = {
    cyan: { top: '#00D4FF', side: '#087CFF', stroke: '#00D4FF' },
    blue: { top: '#4DA3FF', side: '#087CFF', stroke: '#4DA3FF' },
    violet: { top: '#A694FF', side: '#795CFF', stroke: '#A694FF' },
  }[accent]

  return (
    <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]" fill="none">
      <polygon
        points="32,8 54,20 32,32 10,20"
        fill={palette.top}
        fillOpacity="0.28"
        stroke={palette.stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <polygon
        points="10,20 32,32 32,56 10,44"
        fill="#0D1B38"
        fillOpacity="0.88"
        stroke={palette.stroke}
        strokeOpacity="0.7"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <polygon
        points="54,20 32,32 32,56 54,44"
        fill={palette.side}
        fillOpacity="0.24"
        stroke={palette.stroke}
        strokeOpacity="0.8"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}
