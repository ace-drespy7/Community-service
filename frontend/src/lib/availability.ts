import type { AvailabilityStatus, Site } from '../types'

export function getSiteSpacesRemaining(site: Site): number | null {
  if (site.student_capacity === null || site.student_capacity === undefined) {
    return null
  }

  return site.student_capacity - site.students_registered
}

export function getAvailabilityStatus(site: Site): AvailabilityStatus {
  if (site.student_capacity === null || site.student_capacity === undefined) {
    return 'INFORMATION_UNAVAILABLE'
  }

  const remaining = getSiteSpacesRemaining(site)

  if (remaining === null) {
    return 'INFORMATION_UNAVAILABLE'
  }

  if (remaining <= 0) return 'FULL'
  if (remaining <= 2) return 'ALMOST_FULL'
  return 'AVAILABLE'
}

export function getAvailabilityLabel(site: Site): string {
  const status = getAvailabilityStatus(site)

  if (status === 'AVAILABLE') return 'Available'
  if (status === 'ALMOST_FULL') return 'Almost Full'
  if (status === 'FULL') return 'Full'
  return 'Information Unavailable'
}

export function getAvailabilityColor(status: AvailabilityStatus): string {
  switch (status) {
    case 'AVAILABLE':
      return 'bg-emerald-100 text-emerald-700 border-emerald-200'
    case 'ALMOST_FULL':
      return 'bg-amber-100 text-amber-700 border-amber-200'
    case 'FULL':
      return 'bg-red-100 text-red-700 border-red-200'
    default:
      return 'bg-slate-200 text-slate-600 border-slate-300'
  }
}
