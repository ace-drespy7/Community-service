import { useMemo, useState } from 'react'
import { Table } from '../components/Table'
import { Select } from '../components/Select'
import { useAppContext } from '../context/AppContext'

export function AdminRegistrationsPage() {
  const { registrations, users, sites, getSiteById } = useAppContext()
  const [organization, setOrganization] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const organizationOptions = useMemo(
    () => [
      { value: 'all', label: 'All organizations' },
      ...sites.map((site) => ({ value: site.id, label: site.organization_name })),
    ],
    [sites],
  )

  const filtered = registrations.filter((registration) => {
    const site = getSiteById(registration.site_id)
    const matchesOrganization = organization === 'all' || registration.site_id === organization
    const matchesStatus = statusFilter === 'all' || registration.status === statusFilter
    return matchesOrganization && matchesStatus && site
  })

  return (
    <div className="space-y-4 pb-10">
      <h1 className="text-3xl font-bold text-slate-900">Registration Management</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Select label="Organization" value={organization} onChange={(e) => setOrganization(e.target.value)} options={organizationOptions} />
        <Select label="Registration status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} options={[{ value: 'all', label: 'All' }, { value: 'confirmed', label: 'Confirmed' }, { value: 'cancelled', label: 'Cancelled' }]} />
      </div>

      <Table
        headers={['Student', 'Student ID', 'Organization', 'Registration Date', 'Status']}
        rows={filtered.map((registration) => {
          const student = users.find((user) => user.id === registration.student_id)
          const site = getSiteById(registration.site_id)
          return [
            student?.full_name ?? 'Unknown',
            student?.student_id ?? 'N/A',
            site?.organization_name ?? 'Unknown',
            new Date(registration.created_at).toLocaleDateString(),
            registration.status,
          ]
        })}
      />
    </div>
  )
}
