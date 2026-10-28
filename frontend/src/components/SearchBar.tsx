import type { InputHTMLAttributes } from 'react'

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string
}

export function SearchBar({ placeholder = 'Search...', className = '', ...props }: SearchBarProps) {
  return (
    <div className="relative">
      <input
        type="search"
        placeholder={placeholder}
        className={`w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 ${className}`}
        {...props}
      />
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
    </div>
  )
}
