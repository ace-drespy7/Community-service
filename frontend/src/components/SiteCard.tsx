import { ArrowRight, Mail, MapPin, Phone, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getAvailabilityColor, getAvailabilityLabel, getSiteSpacesRemaining } from '../lib/availability'
import type { Site } from '../types'

interface SiteCardProps {
  site: Site
}

export function SiteCard({ site }: SiteCardProps) {
  const status = getAvailabilityLabel(site)
  const tone = getAvailabilityColor(site.student_capacity === null ? 'INFORMATION_UNAVAILABLE' : site.student_capacity - site.students_registered <= 0 ? 'FULL' : site.student_capacity - site.students_registered <= 2 ? 'ALMOST_FULL' : 'AVAILABLE')
  const spacesRemaining = getSiteSpacesRemaining(site)

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{site.organization_name}</h3>
        </div>
        <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${tone}`}>{status}</span>
      </div>

      <div className="space-y-2 text-sm text-slate-600">
        <div className="flex items-center gap-2"><MapPin size={14} className="text-slate-400" /> {site.location}</div>
        {site.phone_numbers ? <div className="flex items-center gap-2"><Phone size={14} className="text-slate-400" /> {site.phone_numbers}</div> : null}
        {site.email ? <div className="flex items-center gap-2"><Mail size={14} className="text-slate-400" /> {site.email}</div> : null}
      </div>

      <div className="mt-4 rounded-xl bg-slate-50 p-3">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span className="flex items-center gap-2"><Users size={14} /> Student Capacity</span>
          <strong className="text-slate-900">{site.student_capacity ?? 'N/A'} students</strong>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
          <span>Remaining spaces</span>
          <strong className="text-slate-900">{spacesRemaining ?? 'N/A'}</strong>
        </div>
      </div>

      <div className="mt-auto pt-5">
        <Link to={`/sites/${site.id}`} className="inline-flex items-center gap-2 font-medium text-brand-700">
          View Details <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}
