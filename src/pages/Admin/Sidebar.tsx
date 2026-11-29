
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  UserRound,
  CreditCard,
  ChartNoAxesCombined,
  Truck,
  Headset,
  Settings,
  // ChevronLeft,
  // ChevronRight,
  Users2Icon,
  X,
} from 'lucide-react'
import { useState } from 'react'
import Logo from "../../assets/logo.png"

const adminMenuItems = [
  {
    title: 'OVERVIEW',
    items: [
      { name: 'Dashboard', path: '/admin-dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'User Creation',
    items: [
      { name: 'users', path: '/admin-users', icon: Users2Icon },
    ],
  },
  {
    title: 'WHOLESALE MANAGEMENT',
    items: [
      { name: 'Applications', path: '/admin-wholesale-applications', icon: ClipboardList },
      { name: 'Wholesale Customers', path: '/admin-wholesale-customers', icon: Users },
    ],
  },
  {
    title: 'PRODUCT MANAGEMENT',
    items: [
      { name: 'products catalog', path: '/admin-products', icon: Truck },
      { name: 'Inventory', path: '/admin-inventories', icon: Truck },
    ],
  },
  {
    title: 'CUSTOMERS & FINANCE',
    items: [
      { name: 'Retail Customers', path: '/retail-customers', icon: UserRound },
      { name: 'Payments', path: '/admin-payments', icon: CreditCard },
      { name: 'Reports & Analytics', path: '/admin-reports', icon: ChartNoAxesCombined },
    ],
  },
  {
    title: 'OPERATIONS',
    items: [
      { name: 'Delivery & Returns', path: '/admin-delivery-returns', icon: Truck },
      { name: 'Support Messages', path: '/admin-support', icon: Headset },
      { name: 'Settings', path: '/admin-settings', icon: Settings },
    ],
  },
//   {
//     title: 'SYSTEM LOGS',
//     items: [
//       { name: 'Logs', path: '/system-logs', icon: ShieldAlert },
//     ],
//   },
]

interface AdminSidebarProps {
  onLogout?: () => void
  mobile?: boolean
  onClose?: () => void
}

function AdminSidebar({mobile, onClose }: AdminSidebarProps) {
  // const [collapsed, setCollapsed] = useState(false)
  const [collapsed] = useState(false)


  return (
    <aside
      className={`relative flex h-full min-h-0 shrink-0 flex-col border-r border-slate-200 bg-white transition-all duration-300
        ${mobile ? 'w-[260px] shadow-xl md:shadow-none' : 'sticky top-0 h-screen'}
        ${collapsed && !mobile ? 'w-[82px]' : !mobile ? 'w-[230px]' : ''}
      `}
    >
      {/* Mobile Close Button */}
      <button
        onClick={onClose}
        className="absolute right-3 top-4 z-20 rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
        aria-label="Close sidebar"
      >
        <X size={20} />
      </button>

      {/* Desktop Collapse Button */}
      {/* <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-[88px] z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-[#FD7E02] hover:text-[#FD7E02] md:flex"
      >
        {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
      </button> */}

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-7">
        {adminMenuItems.map((group) => (
          <div key={group.title}>
            {(!collapsed || mobile) && (
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-slate-400">
                {group.title}
              </p>
            )}

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    title={collapsed && !mobile ? item.name : undefined}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-all duration-200 ${
                        isActive
                          ? 'text-amber-500'
                          : 'text-slate-500 hover:bg-slate-50 hover:text-[#1D4ED8]'
                      } ${collapsed && !mobile ? 'justify-center' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          size={19}
                          strokeWidth={isActive ? 2.4 : 1.9}
                          className={
                            isActive
                              ? 'text-black'
                              : 'text-[#FD7E02] group-hover:text-black'
                          }
                        />

                        {(!collapsed || mobile) && <span>{item.name}</span>}

                        {(!collapsed || mobile) && isActive && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#FD7E02]" />
                        )}
                      </>
                    )}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-slate-100 p-4">
        <div
          className={`mb-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3 ${
            collapsed && !mobile ? 'justify-center' : ''
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-[#1D4ED8]">
            <img src={Logo} alt="" />
          </div>

          {(!collapsed || mobile) && (
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-800">
                Administrator
              </p>
              <p className="text-[10px] text-slate-400">
                Store Management
              </p>
            </div>
          )}
        </div>

        {/* <button
          onClick={onLogout}
          title={collapsed && !mobile ? 'Logout' : undefined}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-rose-500 transition hover:bg-rose-50 ${
            collapsed && !mobile ? 'justify-center' : ''
          }`}
        >
          <LogOut size={19} />
          {(!collapsed || mobile) && <span>Logout</span>}
        </button> */}
      </div>
    </aside>
  )
}

export default AdminSidebar
