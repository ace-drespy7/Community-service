import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { LoadingState } from '../components/LoadingState'
import { SearchBar } from '../components/SearchBar'
import { Select } from '../components/Select'
import { SiteCard } from '../components/SiteCard'
import { useAppContext } from '../context/AppContext'
import { getAvailabilityStatus } from '../lib/availability'

const availabilityOptions = [
  { value: 'all', label: 'All' },
  { value: 'AVAILABLE', label: 'Available' },
  { value: 'ALMOST_FULL', label: 'Almost Full' },
  { value: 'FULL', label: 'Full' },
]

const serviceTypeOptions = [
  { value: 'all', label: 'All' },
  { value: 'Hands-on', label: 'Hands-on' },
  { value: 'Hands-on only', label: 'Hands-on only' },
  { value: 'Project only', label: 'Project only' },
  { value: 'Other', label: 'Other' },
]

export function SitesPage() {
  const { sites } = useAppContext()
  const [search, setSearch] = useState('')
  const [availability, setAvailability] = useState('all')
  const [serviceType, setServiceType] = useState('all')
  const [location, setLocation] = useState('all')
  const [sortBy, setSortBy] = useState('organization_name')
  const [loading] = useState(false)

  const locations = useMemo(() => {
    const list = new Set(sites.map((site) => site.location).filter(Boolean))
    return Array.from(list).sort()
  }, [sites])

  const filteredSites = useMemo(() => {
    const query = search.trim().toLowerCase()

    return [...sites]
      .filter((site) => {
        const status = getAvailabilityStatus(site)
        const matchesSearch =
          !query ||
          site.organization_name.toLowerCase().includes(query) ||
          site.location.toLowerCase().includes(query) ||
          (site.phone_numbers ?? '').toLowerCase().includes(query)

        const matchesAvailability = availability === 'all' || status === availability
        const matchesServiceType = serviceType === 'all' || site.service_type === serviceType
        const matchesLocation = location === 'all' || site.location === location

        return matchesSearch && matchesAvailability && matchesServiceType && matchesLocation
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'organization_name':
            return a.organization_name.localeCompare(b.organization_name)
          case 'location':
            return a.location.localeCompare(b.location)
          case 'spaces_desc':
            return (b.student_capacity ?? 0) - (a.student_capacity ?? 0)
          case 'spaces_asc':
            return (a.student_capacity ?? 0) - (b.student_capacity ?? 0)
          default:
            return 0
        }
      })
  }, [sites, search, availability, serviceType, location, sortBy])

  return (
    <div className="space-y-6 pb-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <Search size={18} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Find a Site</h1>
            <p className="text-sm text-slate-500">Explore approved Fall 2026 placements</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <div className="xl:col-span-2">
            <SearchBar
              placeholder="Search organizations or locations..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select label="Availability" value={availability} onChange={(e) => setAvailability(e.target.value)} options={availabilityOptions} />
          <Select label="Service Type" value={serviceType} onChange={(e) => setServiceType(e.target.value)} options={serviceTypeOptions} />
          <Select label="Location" value={location} onChange={(e) => setLocation(e.target.value)} options={[{ value: 'all', label: 'All' }, ...locations.map((value) => ({ value, label: value }))]} />
        </div>

        <div className="mt-4 flex items-center justify-end">
          <Select
            label="Sort by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { value: 'organization_name', label: 'Organization name' },
              { value: 'location', label: 'Location' },
              { value: 'spaces_desc', label: 'Most spaces available' },
              { value: 'spaces_asc', label: 'Fewest spaces available' },
            ]}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
        <div className="flex items-center gap-2 font-medium"><SlidersHorizontal size={16} /> Important Information</div>
        <p className="mt-2">Public schools, including primary schools, are for projects only. Hands-on experience is not allowed unless approval has been given.</p>
      </div>

      {loading ? <LoadingState message="Loading sites..." /> : null}

      {!loading && filteredSites.length === 0 ? (
        <EmptyState
          title="No community-service sites found."
          description="Try changing your search or filters."
          action={<Button variant="primary">Reset Filters</Button>}
        />
      ) : null}

      {!loading && filteredSites.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredSites.map((site) => (
            <SiteCard key={site.id} site={site} />
          ))}
        </div>
      ) : null}
    </div>
  )
}
