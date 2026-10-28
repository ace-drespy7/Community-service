import { ArrowLeft, Building2, Mail, MapPin, Phone, Users } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { ConfirmationModal } from '../components/ConfirmationModal'
import { useAppContext } from '../context/AppContext'
import { getAvailabilityLabel, getSiteSpacesRemaining } from '../lib/availability'
import { useState } from 'react'

export function SiteDetailPage() {
  const { id } = useParams()
  const { getSiteById, currentUser, registerSite } = useAppContext()
  const navigate = useNavigate()
  const [showConfirm, setShowConfirm] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const site = getSiteById(id ?? '')

  if (!site) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <h2 className="text-xl font-semibold text-slate-900">Site not found</h2>
      </div>
    )
  }

  const remaining = getSiteSpacesRemaining(site)
  const statusText = getAvailabilityLabel(site)

  const handleRegister = () => {
    try {
      if (!currentUser) {
        navigate('/login')
        return
      }

      registerSite(site.id)
      setToast('Registration successful')
      setShowConfirm(false)
      navigate('/my-registration')
    } catch (error) {
      setToast(error instanceof Error ? error.message : 'Unable to complete registration')
      setShowConfirm(false)
    }
  }

  return (
    <div className="space-y-6 pb-10">
      <Link to="/sites" className="inline-flex items-center gap-2 text-sm font-medium text-brand-700">
        <ArrowLeft size={16} /> Back to Sites
      </Link>

      <Card className="p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{site.organization_name}</h1>
            <p className="mt-2 text-sm text-slate-500">{site.service_type ?? 'Service type not specified'}</p>
          </div>
          <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            {statusText} • {remaining ?? 'N/A'} spaces remaining
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-500"><MapPin size={16} /> Location</div>
            <p className="mt-2 text-base font-medium text-slate-900">{site.location}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-500"><Phone size={16} /> Contact</div>
            <p className="mt-2 text-base font-medium text-slate-900">{site.phone_numbers || 'Not provided'}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-500"><Users size={16} /> Student Capacity</div>
            <p className="mt-2 text-base font-medium text-slate-900">{site.student_capacity ?? 'Unknown'} students</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-slate-500"><Building2 size={16} /> Availability</div>
            <p className="mt-2 text-base font-medium text-slate-900">{remaining ?? 'N/A'} spaces remaining</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="primary" onClick={() => setShowConfirm(true)} disabled={site.student_capacity !== null && remaining !== null && remaining <= 0}>
            Register for This Site
          </Button>
          {site.phone_numbers ? (
            <a href={`tel:${site.phone_numbers.replace(/\s+/g, '')}`} className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              <Phone size={16} className="mr-2" /> Call Organization
            </a>
          ) : null}
          {site.email ? (
            <a href={`mailto:${site.email}`} className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              <Mail size={16} className="mr-2" /> Email Organization
            </a>
          ) : null}
        </div>
      </Card>

      {toast ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{toast}</div>
      ) : null}

      <ConfirmationModal
        open={showConfirm}
        title="Confirm Community Service Registration"
        description={`Organization: ${site.organization_name}\nLocation: ${site.location}\nSpaces remaining: ${remaining ?? 'N/A'}\nService type: ${site.service_type ?? 'Unknown'}\nAre you sure you want to register for this site?`}
        confirmLabel="Confirm Registration"
        onClose={() => setShowConfirm(false)}
        onConfirm={handleRegister}
      />
    </div>
  )
}
