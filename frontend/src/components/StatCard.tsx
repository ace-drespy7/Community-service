import type { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: string | number
  helper?: string
  icon?: ReactNode
}

export function StatCard({ title, value, helper, icon }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{title}</span>
        {icon ? <span className="text-brand-600">{icon}</span> : null}
      </div>
      <div className="text-3xl font-bold text-slate-900">{value}</div>
      {helper ? <div className="mt-2 text-sm text-slate-500">{helper}</div> : null}
    </div>
  )
}
