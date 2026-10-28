import { ArrowRight, Building2, CheckCircle2, MapPin, Search, Users } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { StatCard } from '../components/StatCard'
import { useAppContext } from '../context/AppContext'
import { getAvailabilityStatus, getSiteSpacesRemaining } from '../lib/availability'

export function LandingPage() {
  const { sites, currentUser } = useAppContext()
  const navigate = useNavigate()

  const totalSites = sites.length
  const availableSites = sites.filter((site) => getAvailabilityStatus(site) === 'AVAILABLE').length
  const openSpaces = sites.reduce((sum, site) => sum + Math.max(0, getSiteSpacesRemaining(site) ?? 0), 0)
  const registeredStudents = sites.reduce((sum, site) => sum + site.students_registered, 0)

  return (
    <div className="space-y-10 pb-12">
      <section className="rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-sky-600 p-8 text-white shadow-soft sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-50">
              Community Service Placements
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Fall 2026</h1>
            <p className="mt-4 max-w-xl text-lg text-brand-50">
              Find an approved community-service site, check availability, and register for your placement.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary" className="bg-white text-brand-700 hover:bg-slate-100" onClick={() => navigate('/sites')}>
                <Search size={18} className="mr-2" /> Find a Site
              </Button>
              <Button variant="outline" className="border-white/50 bg-white/10 text-white hover:bg-white/20" onClick={() => navigate(currentUser ? '/my-registration' : '/login')}>
                My Registration
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-3 text-white/90">
              <Building2 size={20} />
              <span className="font-semibold">Approved Sites</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 text-center">
              <div className="rounded-xl bg-white/10 p-4">
                <div className="text-3xl font-bold">{totalSites}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-brand-50">Sites</div>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <div className="text-3xl font-bold">{openSpaces}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-brand-50">Open Spaces</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Approved Sites" value={totalSites} icon={<MapPin size={18} />} />
        <StatCard title="Available Sites" value={availableSites} icon={<CheckCircle2 size={18} />} />
        <StatCard title="Open Spaces" value={openSpaces} icon={<Users size={18} />} />
        <StatCard title="Registered Students" value={registeredStudents} icon={<Building2 size={18} />} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="p-6">
          <h2 className="text-2xl font-semibold text-slate-900">Important Information</h2>
          <div className="mt-4 space-y-4 text-slate-600">
            <p>Public schools, including primary schools, are for projects only. Hands-on experience is not allowed unless approval has been given.</p>
            <p>Students must seek approval for a new site or organization that is not on the approved list before beginning their Community Service.</p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-semibold text-slate-900">Quick Start</h2>
          <div className="mt-4 space-y-3">
            <Link to="/sites" className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Browse approved sites <ArrowRight size={16} />
            </Link>
            <Link to="/login" className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Login or create an account <ArrowRight size={16} />
            </Link>
            <Link to="/my-registration" className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
              View your registration status <ArrowRight size={16} />
            </Link>
          </div>
        </Card>
      </section>
    </div>
  )
}
