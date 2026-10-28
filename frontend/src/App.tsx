import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Sidebar } from './components/Sidebar'
import { AppProvider, useAppContext } from './context/AppContext'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import { AdminRegistrationsPage } from './pages/AdminRegistrationsPage'
import { AdminSiteFormPage } from './pages/AdminSiteFormPage'
import { AdminSitesPage } from './pages/AdminSitesPage'
import { AdminStudentsPage } from './pages/AdminStudentsPage'
import { AuthPage } from './pages/AuthPage'
import { LandingPage } from './pages/LandingPage'
import { MyRegistrationPage } from './pages/MyRegistrationPage'
import { SiteDetailPage } from './pages/SiteDetailPage'
import { SitesPage } from './pages/SitesPage'

function ProtectedRoute({ children, requireAdmin = false }: { children: React.ReactNode; requireAdmin?: boolean }) {
  const { currentUser } = useAppContext()

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  if (requireAdmin && currentUser.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <Sidebar />
      <div>{children}</div>
    </div>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/sites" element={<SitesPage />} />
      <Route path="/sites/:id" element={<SiteDetailPage />} />
      <Route path="/my-registration" element={<ProtectedRoute><MyRegistrationPage /></ProtectedRoute>} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />

      <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminLayout><AdminDashboardPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/sites" element={<ProtectedRoute requireAdmin><AdminLayout><AdminSitesPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/sites/new" element={<ProtectedRoute requireAdmin><AdminLayout><AdminSiteFormPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/sites/:id/edit" element={<ProtectedRoute requireAdmin><AdminLayout><AdminSiteFormPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/students" element={<ProtectedRoute requireAdmin><AdminLayout><AdminStudentsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/registrations" element={<ProtectedRoute requireAdmin><AdminLayout><AdminRegistrationsPage /></AdminLayout></ProtectedRoute>} />
    </Routes>
  )
}

function AppContent() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AppRoutes />
      </main>
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  )
}
