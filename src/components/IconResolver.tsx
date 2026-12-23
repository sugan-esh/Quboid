import {
  Activity,
  BrainCircuit,
  Building2,
  CloudCog,
  Code2,
  Compass,
  Cpu,
  Database,
  Factory,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Layers,
  MessageSquareCode,
  Network,
  PenTool,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Target,
  Truck,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Activity,
  BrainCircuit,
  Building2,
  CloudCog,
  Code2,
  Compass,
  Cpu,
  Database,
  Factory,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Layers,
  MessageSquareCode,
  Network,
  PenTool,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Target,
  Truck,
  Workflow,
}

interface IconResolverProps {
  name: string
  className?: string
  strokeWidth?: number
}

export function IconResolver({
  name,
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}: IconResolverProps) {
  const Component = iconMap[name] ?? Cpu
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}
