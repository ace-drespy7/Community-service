import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { seedSites } from '../data/seedSites'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Profile, Registration, Site } from '../types'

interface AppState {
  users: Profile[]
  sites: Site[]
  registrations: Registration[]
}

interface AppContextValue {
  users: Profile[]
  currentUser: Profile | null
  sites: Site[]
  registrations: Registration[]
  adminUsers: Profile[]
  login: (email: string, password: string) => Profile
  registerUser: (payload: {
    full_name: string
    student_id: string
    email: string
    password: string
  }) => Profile
  logout: () => void
  addSite: (site: Omit<Site, 'id' | 'students_registered' | 'created_at' | 'updated_at'>) => Site
  updateSite: (siteId: string, updates: Partial<Site>) => Site
  deleteSite: (siteId: string) => void
  registerSite: (siteId: string) => Registration
  cancelRegistration: (registrationId: string) => void
  getSiteById: (siteId: string) => Site | undefined
  getStudentRegistration: (studentId: string) => Registration | undefined
  getSiteRegistrations: (siteId: string) => Registration[]
  setCurrentUser: (user: Profile | null) => void
}

const AppContext = createContext<AppContextValue | null>(null)

const initialUsers: Profile[] = [
  {
    id: 'admin-1',
    full_name: 'Campus Admin',
    student_id: 'ADMIN-001',
    email: 'admin@communityservice.ac.ke',
    password: 'admin123',
    role: 'admin',
    created_at: new Date().toISOString(),
  },
]

const STORAGE_KEY = 'community-service-app-state-v1'

const defaultState: AppState = {
  users: initialUsers,
  sites: seedSites,
  registrations: [],
}

function loadState(): AppState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return defaultState
    const parsed = JSON.parse(saved) as Partial<AppState>
    return {
      users: parsed.users ?? defaultState.users,
      sites: parsed.sites ?? defaultState.sites,
      registrations: parsed.registrations ?? defaultState.registrations,
    }
  } catch {
    return defaultState
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useLocalStorage<AppState>(STORAGE_KEY, defaultState)
  const [currentUser, setCurrentUser] = useState<Profile | null>(() => {
    try {
      const saved = localStorage.getItem('community-service-current-user')
      return saved ? (JSON.parse(saved) as Profile) : null
    } catch {
      return null
    }
  })

  const users = state.users
  const sites = state.sites
  const registrations = state.registrations

  const adminUsers = useMemo(() => users.filter((user) => user.role === 'admin'), [users])

  const persistState = (nextState: AppState) => {
    setState(nextState)
  }

  const login = (email: string, password: string) => {
    const match = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase().trim() && user.password === password,
    )

    if (!match) {
      throw new Error('Invalid email or password.')
    }

    setCurrentUser(match)
    localStorage.setItem('community-service-current-user', JSON.stringify(match))
    return match
  }

  const registerUser = ({
    full_name,
    student_id,
    email,
    password,
  }: {
    full_name: string
    student_id: string
    email: string
    password: string
  }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const existing = users.some((user) => user.email.toLowerCase() === normalizedEmail)

    if (existing) {
      throw new Error('An account with that email already exists.')
    }

    const newUser: Profile = {
      id: `student-${Date.now()}`,
      full_name: full_name.trim(),
      student_id: student_id.trim(),
      email: normalizedEmail,
      password,
      role: 'student',
      created_at: new Date().toISOString(),
    }

    const nextUsers = [...users, newUser]
    persistState({ ...state, users: nextUsers })
    setCurrentUser(newUser)
    localStorage.setItem('community-service-current-user', JSON.stringify(newUser))
    return newUser
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('community-service-current-user')
  }

  const addSite = (sitePayload: Omit<Site, 'id' | 'students_registered' | 'created_at' | 'updated_at'>) => {
    const nextSite: Site = {
      ...sitePayload,
      id: `site-${Date.now()}`,
      students_registered: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    persistState({ ...state, sites: [...sites, nextSite] })
    return nextSite
  }

  const updateSite = (siteId: string, updates: Partial<Site>) => {
    const nextSites = sites.map((site) =>
      site.id === siteId
        ? {
            ...site,
            ...updates,
            updated_at: new Date().toISOString(),
          }
        : site,
    )

    persistState({ ...state, sites: nextSites })
    return nextSites.find((site) => site.id === siteId) as Site
  }

  const deleteSite = (siteId: string) => {
    persistState({
      ...state,
      sites: sites.filter((site) => site.id !== siteId),
      registrations: registrations.filter((registration) => registration.site_id !== siteId),
    })
  }

  const getSiteById = (siteId: string) => sites.find((site) => site.id === siteId)

  const getStudentRegistration = (studentId: string) =>
    registrations.find((registration) => registration.student_id === studentId && registration.status === 'confirmed')

  const getSiteRegistrations = (siteId: string) =>
    registrations.filter((registration) => registration.site_id === siteId && registration.status === 'confirmed')

  const registerSite = (siteId: string) => {
    if (!currentUser) {
      throw new Error('You must be logged in to register.')
    }

    const site = getSiteById(siteId)
    if (!site) {
      throw new Error('The selected site could not be found.')
    }

    const existingRegistration = getStudentRegistration(currentUser.id)
    if (existingRegistration) {
      throw new Error('You already have a community-service placement. Please cancel your existing placement before registering for another site.')
    }

    const activeCount = getSiteRegistrations(siteId).length
    const remaining = site.student_capacity === null ? null : site.student_capacity - activeCount

    if (site.student_capacity === null || remaining === null) {
      throw new Error('This site does not have a known capacity. Please choose another site.')
    }

    if (remaining <= 0) {
      throw new Error('This site is now full. Please select another site.')
    }

    const registration: Registration = {
      id: `registration-${Date.now()}`,
      student_id: currentUser.id,
      site_id: siteId,
      status: 'confirmed',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    persistState({
      ...state,
      registrations: [...registrations, registration],
      sites: sites.map((item) =>
        item.id === siteId
          ? {
              ...item,
              students_registered: getSiteRegistrations(siteId).length + 1,
              updated_at: new Date().toISOString(),
            }
          : item,
      ),
    })

    return registration
  }

  const cancelRegistration = (registrationId: string) => {
    persistState({
      ...state,
      registrations: registrations.map((registration) =>
        registration.id === registrationId
          ? { ...registration, status: 'cancelled', updated_at: new Date().toISOString() }
          : registration,
      ),
      sites: sites.map((site) => {
        const activeCount = registrations.filter(
          (registration) =>
            registration.site_id === site.id &&
            registration.status === 'confirmed' &&
            registration.id !== registrationId,
        ).length

        return { ...site, students_registered: activeCount, updated_at: new Date().toISOString() }
      }),
    })
  }

  const contextValue = useMemo<AppContextValue>(
    () => ({
      users,
      currentUser,
      sites,
      registrations,
      adminUsers,
      login,
      registerUser,
      logout,
      addSite,
      updateSite,
      deleteSite,
      registerSite,
      cancelRegistration,
      getSiteById,
      getStudentRegistration,
      getSiteRegistrations,
      setCurrentUser,
    }),
    [users, currentUser, sites, registrations, adminUsers],
  )

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }

  return context
}

export function getInitialAppState() {
  return loadState()
}
