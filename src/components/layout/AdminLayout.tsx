
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from '../../pages/Admin/Sidebar'
import AdminHeader from '../../pages/Admin/Header'
import { Menu, X } from 'lucide-react'

function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen flex-col overflow-hidden">

      {/* Admin Header */}
      <AdminHeader />

      {/* Sidebar and Main Content */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden bg-gradient-to-tr from-white via-white to-amber-50">

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="fixed bottom-5 left-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-[#FD7E02] text-white shadow-lg md:hidden"
          aria-label="Toggle admin menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Overlay */}
        {mobileOpen && (
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
          />
        )}

        {/* Admin Sidebar */}
        <div
          className={`
            fixed inset-y-0 left-0 z-50 transition-transform duration-300
            md:relative md:translate-x-0
            ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
        >
          <AdminSidebar
            mobile
            onClose={() => setMobileOpen(false)}
          />
        </div>

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">

          <main className="min-h-[70vh] flex-1 p-2">
            <Outlet />
          </main>

        </div>
      </div>
    </div>
  )
}

export default AdminLayout
