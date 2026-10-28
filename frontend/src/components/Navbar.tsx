import { Building2, LogOut, Menu, User } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { Button } from './Button'
import { useAppContext } from '../context/AppContext'
import { useState } from 'react'

export function Navbar() {
  const { currentUser, logout } = useAppContext()
  const [menuOpen, setMenuOpen] = useState(false)

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'} `

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-slate-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
            <Building2 size={18} />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Community Service</p>
            <p className="text-sm font-semibold">Fall 2026</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/sites" className={navClass}>Sites</NavLink>
          <NavLink to="/my-registration" className={navClass}>My Registration</NavLink>
          {currentUser?.role === 'admin' ? <NavLink to="/admin" className={navClass}>Admin</NavLink> : null}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {currentUser ? (
            <>
              <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                <User size={16} />
                {currentUser.full_name}
              </div>
              <Button variant="outline" onClick={logout} className="gap-2">
                <LogOut size={16} /> Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-slate-900">Login</Link>
              <Link to="/register" className="text-sm font-medium text-brand-700">Register</Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-xl border border-slate-200 p-2 md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            <NavLink to="/" className={navClass}>Home</NavLink>
            <NavLink to="/sites" className={navClass}>Sites</NavLink>
            <NavLink to="/my-registration" className={navClass}>My Registration</NavLink>
            {currentUser?.role === 'admin' ? <NavLink to="/admin" className={navClass}>Admin</NavLink> : null}
            {!currentUser ? (
              <>
                <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700">Login</Link>
                <Link to="/register" className="rounded-lg px-3 py-2 text-sm font-medium text-brand-700">Register</Link>
              </>
            ) : (
              <Button variant="outline" onClick={logout} className="justify-start gap-2">
                <LogOut size={16} /> Logout
              </Button>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}
