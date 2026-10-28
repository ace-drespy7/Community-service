import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Input } from '../components/Input'
import { Select } from '../components/Select'
import { useAppContext } from '../context/AppContext'

const serviceTypeOptions = [
  { value: 'Hands-on', label: 'Hands-on' },
  { value: 'Hands-on only', label: 'Hands-on only' },
  { value: 'Project only', label: 'Project only' },
  { value: 'Other', label: 'Other' },
]

export function AdminSiteFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getSiteById, addSite, updateSite } = useAppContext()
  const existingSite = useMemo(() => (id ? getSiteById(id) : undefined), [id, getSiteById])

  const [form, setForm] = useState({
    organization_name: existingSite?.organization_name ?? '',
    location: existingSite?.location ?? '',
    phone_numbers: existingSite?.phone_numbers ?? '',
    email: existingSite?.email ?? '',
    student_capacity: String(existingSite?.student_capacity ?? ''),
    service_type: existingSite?.service_type ?? 'Hands-on only',
    notes: existingSite?.notes ?? '',
  })

  const [error, setError] = useState('')

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.organization_name.trim() || !form.location.trim()) {
      setError('Organization name and location are required.')
      return
    }

    const payload = {
      organization_name: form.organization_name.trim(),
      location: form.location.trim(),
      phone_numbers: form.phone_numbers.trim(),
      email: form.email.trim(),
      student_capacity: form.student_capacity === '' ? null : Number(form.student_capacity),
      service_type: form.service_type,
      notes: form.notes.trim(),
    }

    if (payload.student_capacity !== null && payload.student_capacity < 0) {
      setError('Student capacity cannot be negative.')
      return
    }

    if (existingSite) {
      updateSite(existingSite.id, payload)
    } else {
      addSite(payload)
    }

    navigate('/admin/sites')
  }

  return (
    <div className="mx-auto max-w-3xl pb-10">
      <Card className="p-6">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">{existingSite ? 'Edit Site' : 'Add New Site'}</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Organization Name *" value={form.organization_name} onChange={(e) => handleChange('organization_name', e.target.value)} />
            <Input label="Location *" value={form.location} onChange={(e) => handleChange('location', e.target.value)} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Phone Number(s)" value={form.phone_numbers} onChange={(e) => handleChange('phone_numbers', e.target.value)} />
            <Input label="Email" type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Student Capacity" type="number" min="0" value={form.student_capacity} onChange={(e) => handleChange('student_capacity', e.target.value)} />
            <Select label="Service Type" value={form.service_type} onChange={(e) => handleChange('service_type', e.target.value)} options={serviceTypeOptions} />
          </div>

          <Input label="Notes" value={form.notes} onChange={(e) => handleChange('notes', e.target.value)} />

          {error ? <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div> : null}

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => navigate('/admin/sites')}>Cancel</Button>
            <Button type="submit">{existingSite ? 'Save Changes' : 'Create Site'}</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
