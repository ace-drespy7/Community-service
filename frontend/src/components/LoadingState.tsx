export function LoadingState({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="flex min-h-[160px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-sm font-medium text-slate-600">
      <div className="flex items-center gap-3">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
        {message}
      </div>
    </div>
  )
}
