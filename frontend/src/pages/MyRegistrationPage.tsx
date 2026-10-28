import { Mail, MapPin, Phone, UserPlus, Users } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
import { useAppContext } from '../context/AppContext'

export function MyRegistrationPage() {
  const { currentUser, getStudentRegistration, getSiteById } = useAppContext()
  const navigate = useNavigate()

  if (!currentUser) {
    return (
      <EmptyState
        title="You don't have a community-service placement yet."
        description="Please log in to view your placement or search for a site."
        action={
          <div className="flex justify-center gap-3">
            <Button variant="primary" onClick={() => navigate('/login')}>Login</Button>
            <Button variant="outline" onClick={() => navigate('/sites')}>Find a Site</Button>
          </div>
        }
      />
    )
  }

  const registration = getStudentRegistration(currentUser.id)
  const site = registration ? getSiteById(registration.site_id) : null

  if (!site) {
    return (
      <EmptyState
        title="You don't have a community-service placement yet."
        description="Search for an approved site and register to get started."
        action={<Button variant="primary" onClick={() => navigate('/sites')}>Find a Site</Button>}
      />
    )
  }

  return (
    <div className="pb-10">
      <Card className="p-6">
        <h1 className="text-3xl font-bold text-slate-900">Your Community Service Placement</h1>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <div>
              <p className="text-sm text-slate-500">Organization</p>
              <p className="text-lg font-semibold text-slate-900">{site.organization_name}</p>
            </div>
            <div className="flex items-center gap-2 text-slate-700"><MapPin size={16} /> {site.location}</div>
            <div className="flex items-center gap-2 text-slate-700"><Phone size={16} /> {site.phone_numbers || 'Not provided'}</div>
            <div className="flex items-center gap-2 text-slate-700"><Mail size={16} /> {site.email || 'Not provided'}</div>
          </div>
          <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-700"><Users size={16} /> Service Type: {site.service_type || 'Not specified'}</div>
            <div className="flex items-center gap-2 text-slate-700"><UserPlus size={16} /> Status: Confirmed</div>
            <div className="flex flex-wrap gap-3 pt-2">
              {site.phone_numbers ? <a href={`tel:${site.phone_numbers.replace(/\s+/g, '')}`} className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700">Call Organization</a> : null}
              {site.email ? <a href={`mailto:${site.email}`} className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700">Email Organization</a> : null}
              <Link to={`/sites/${site.id}`} className="inline-flex items-center rounded-xl bg-brand-600 px-3 py-2 text-sm font-medium text-white">View Site</Link>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
