export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const

export function AccentPillClass(accent: 'blue' | 'cyan' | 'violet'): {
  iconBg: string
  iconText: string
  borderHover: string
  glow: string
  dot: string
} {
  switch (accent) {
    case 'cyan':
      return {
        iconBg: 'bg-[#00D4FF]/12 border-[#00D4FF]/28',
        iconText: 'text-[#00D4FF]',
        borderHover: 'group-hover:border-[#00D4FF]/45',
        glow: 'from-[#00D4FF]/16',
        dot: 'bg-[#00D4FF]',
      }
    case 'violet':
      return {
        iconBg: 'bg-[#795CFF]/14 border-[#795CFF]/32',
        iconText: 'text-[#A694FF]',
        borderHover: 'group-hover:border-[#795CFF]/50',
        glow: 'from-[#795CFF]/18',
        dot: 'bg-[#795CFF]',
      }
    default:
      return {
        iconBg: 'bg-[#087CFF]/14 border-[#087CFF]/32',
        iconText: 'text-[#4DA3FF]',
        borderHover: 'group-hover:border-[#087CFF]/50',
        glow: 'from-[#087CFF]/18',
        dot: 'bg-[#087CFF]',
      }
  }
}
