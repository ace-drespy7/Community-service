interface BadgeProps {
  label: string
  tone?: 'success' | 'warning' | 'danger' | 'neutral'
  className?: string
}

export function Badge({ label, tone = 'neutral', className = '' }: BadgeProps) {
  const tones = {
    success: 'border border-emerald-200 bg-emerald-100 text-emerald-700',
    warning: 'border border-amber-200 bg-amber-100 text-amber-700',
    danger: 'border border-red-200 bg-red-100 text-red-700',
    neutral: 'border border-slate-200 bg-slate-100 text-slate-600',
  }

  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]} ${className}`}>{label}</span>
}
