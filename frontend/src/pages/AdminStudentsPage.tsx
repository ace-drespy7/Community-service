import { useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { SearchBar } from '../components/SearchBar'
import { Table } from '../components/Table'
import { useAppContext } from '../context/AppContext'

export function AdminStudentsPage() {
  const { users, getStudentRegistration, getSiteById, cancelRegistration } = useAppContext()
  const [query, setQuery] = useState('')

  const studentUsers = useMemo(
    () =>
      users
        .filter((user) => user.role === 'student')
        .filter((user) => {
          const q = query.trim().toLowerCase()
          if (!q) return true
          return user.full_name.toLowerCase().includes(q) || user.student_id.toLowerCase().includes(q) || user.email.toLowerCase().includes(q)
        }),
    [users, query],
  )

  return (
    <div className="space-y-4 pb-10">
      <h1 className="text-3xl font-bold text-slate-900">Student Management</h1>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
        <SearchBar placeholder="Search students..." value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <Table
        headers={['Student', 'Student ID', 'Email', 'Organization', 'Status', 'Actions']}
        rows={studentUsers.map((student) => {
          const registration = getStudentRegistration(student.id)
          const site = registration ? getSiteById(registration.site_id) : null

          return [
            student.full_name,
            student.student_id,
            student.email,
            site?.organization_name ?? 'N/A',
            registration ? 'Confirmed' : 'No registration',
            <div key={student.id} className="flex gap-2">
              {registration ? (
                <Button variant="outline" onClick={() => cancelRegistration(registration.id)}>Cancel</Button>
              ) : (
                <Button variant="outline" disabled>No Registration</Button>
              )}
            </div>,
          ]
        })}
      />
    </div>
  )
}
