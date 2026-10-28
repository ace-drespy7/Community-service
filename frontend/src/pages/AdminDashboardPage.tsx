import { AlertTriangle, CheckCircle2, ClipboardList, Users } from 'lucide-react'
import { Card } from '../components/Card'
import { StatCard } from '../components/StatCard'
import { Table } from '../components/Table'
import { useAppContext } from '../context/AppContext'
import { getAvailabilityStatus, getSiteSpacesRemaining } from '../lib/availability'

export function AdminDashboardPage() {
  const { sites } = useAppContext()

  const totalCapacity = sites.reduce((sum, site) => sum + (site.student_capacity ?? 0), 0)
  const totalRegistered = sites.reduce((sum, site) => sum + site.students_registered, 0)
  const availableSpaces = sites.reduce((sum, site) => sum + Math.max(0, getSiteSpacesRemaining(site) ?? 0), 0)
  const fullSites = sites.filter((site) => getAvailabilityStatus(site) === 'FULL').length
  const availableSites = sites.filter((site) => getAvailabilityStatus(site) === 'AVAILABLE').length
  const almostFullSites = sites.filter((site) => getAvailabilityStatus(site) === 'ALMOST_FULL').length

  const approaching = sites
    .map((site) => ({ ...site, remaining: getSiteSpacesRemaining(site) ?? 0 }))
    .filter((site) => site.remaining <= 2 && site.remaining >= 0)
    .slice(0, 5)

  return (
    <div className="space-y-6 pb-10">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Total Sites" value={sites.length} icon={<ClipboardList size={18} />} />
        <StatCard title="Total Capacity" value={totalCapacity} icon={<Users size={18} />} />
        <StatCard title="Registered Students" value={totalRegistered} icon={<Users size={18} />} />
        <StatCard title="Available Spaces" value={availableSpaces} icon={<CheckCircle2 size={18} />} />
        <StatCard title="Full Sites" value={fullSites} icon={<AlertTriangle size={18} />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">Site Availability Summary</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
              <span>Available sites</span>
              <strong>{availableSites}</strong>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
              <span>Almost-full sites</span>
              <strong>{almostFullSites}</strong>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              <span>Full sites</span>
              <strong>{fullSites}</strong>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">Sites approaching capacity</h2>
          {approaching.length === 0 ? <p className="text-sm text-slate-500">No sites are near capacity.</p> : (
            <Table
              headers={['Organization', 'Location', 'Remaining']}
              rows={approaching.map((site) => [
                site.organization_name,
                site.location,
                <span key={site.id} className="font-semibold text-amber-700">{site.remaining}</span>,
              ])}
            />
          )}
        </Card>
      </div>
    </div>
  )
}
