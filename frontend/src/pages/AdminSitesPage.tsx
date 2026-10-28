import { Pencil, Plus, Trash2, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { Table } from '../components/Table'
import { useAppContext } from '../context/AppContext'
import { getAvailabilityLabel, getSiteSpacesRemaining } from '../lib/availability'

export function AdminSitesPage() {
  const { sites, deleteSite } = useAppContext()

  const onDelete = (siteId: string) => {
    if (window.confirm('Delete this site?')) {
      deleteSite(siteId)
    }
  }

  if (sites.length === 0) {
    return (
      <EmptyState
        title="No sites yet"
        description="Add your first site to begin managing community-service placements."
        action={<Link to="/admin/sites/new"><Button variant="primary">+ Add New Site</Button></Link>}
      />
    )
  }

  return (
    <div className="space-y-4 pb-10">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-slate-900">Site Management</h1>
        <Link to="/admin/sites/new"><Button variant="primary"><Plus size={16} className="mr-2" /> Add New Site</Button></Link>
      </div>

      <Table
        headers={['Organization', 'Location', 'Capacity', 'Registered', 'Remaining', 'Status', 'Actions']}
        rows={sites.map((site) => {
          const remaining = getSiteSpacesRemaining(site)
          const status = getAvailabilityLabel(site)
          return [
            site.organization_name,
            site.location,
            site.student_capacity ?? 'N/A',
            site.students_registered,
            remaining ?? 'N/A',
            status,
            <div key={site.id} className="flex gap-2">
              <Link to={`/sites/${site.id}`} className="rounded-lg bg-slate-100 p-2 text-slate-700"><Eye size={16} /></Link>
              <Link to={`/admin/sites/${site.id}/edit`} className="rounded-lg bg-brand-50 p-2 text-brand-700"><Pencil size={16} /></Link>
              <button type="button" onClick={() => onDelete(site.id)} className="rounded-lg bg-red-50 p-2 text-red-700"><Trash2 size={16} /></button>
            </div>,
          ]
        })}
      />
    </div>
  )
}
