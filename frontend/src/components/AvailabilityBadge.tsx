import { AlertTriangle, CheckCircle2, CircleSlash, Info } from 'lucide-react'
import { getAvailabilityColor, getAvailabilityLabel, getAvailabilityStatus } from '../lib/availability'
import type { Site } from '../types'

export function AvailabilityBadge({ site }: { site: Site }) {
  const status = getAvailabilityStatus(site)
  const tone = getAvailabilityColor(status)
  const label = getAvailabilityLabel(site)

  const iconMap = {
    AVAILABLE: CheckCircle2,
    ALMOST_FULL: AlertTriangle,
    FULL: CircleSlash,
    INFORMATION_UNAVAILABLE: Info,
  }

  const Icon = iconMap[status]

  return (
    <div className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold ${tone}`}>
      <Icon size={12} />
      {label}
    </div>
  )
}
