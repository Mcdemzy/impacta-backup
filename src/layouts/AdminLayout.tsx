import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { AdminSidebar } from '../components/admin/AdminSidebar'
import { AdminTopbar } from '../components/admin/AdminTopbar'
import { isAuthenticated } from '../services/auth'

export function AdminLayout() {
  const location = useLocation()

  if (!isAuthenticated()) {
    return <Navigate to="/admin/sign-in" state={{ from: location }} replace />
  }

  return (
    <div className="flex min-h-screen bg-base">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}