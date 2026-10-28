import type { ReactNode } from 'react'

interface ToastProps {
  tone?: 'success' | 'error' | 'warning'
  children: ReactNode
}

export function Toast({ tone = 'success', children }: ToastProps) {
  const tones = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    error: 'border-red-200 bg-red-50 text-red-800',
    warning: 'border-amber-200 bg-amber-50 text-amber-800',
  }

  return <div className={`rounded-xl border px-4 py-3 text-sm font-medium ${tones[tone]}`}>{children}</div>
}
