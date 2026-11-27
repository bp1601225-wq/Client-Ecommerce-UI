
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, ShoppingCart, X, LogOut } from 'lucide-react'
import { useState } from 'react'
import { menuItems } from './NavItems'
import logo from "../../../src/assets/logo.png"
import { Button } from '@mui/material'
import { authClient } from '../../lib/auth-client'
import { useCartStore } from '../ZustandShare/OrderCartZuts'

export default function WholesaleNavBar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const { data: session, isPending } = authClient.useSession()
  const cartCount = useCartStore((state) => state.WholesaleCartCount)
  const navigate = useNavigate()

  if (isPending || !session?.user) return null

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true)

      const { error } = await authClient.signOut()

      if (error) {
        throw new Error(error.message)
      }

      setShowLogoutModal(false)
      navigate('/whole-sale', { replace: true })

    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      setIsLoggingOut(false)

      
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111111] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="flex h-[76px] items-center justify-between gap-5">

            {/* BRAND */}
            <Link to="/whole-sale-dashboard" className="flex shrink-0 items-center gap-3">
              <img src={logo} alt="MachLuxe" width={50} />

              <div>
                <h1 className="text-[17px] font-black tracking-tight text-white">
                  MachLuxe
                  <span className="ml-1.5 font-semibold text-[#fd7e02]">
                    Wholesale
                  </span>
                </h1>

                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.25em] text-gray-500">
                  Business Portal
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden items-center gap-1 lg:flex">
              {menuItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative rounded-lg px-3 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#fd7e02]/10 text-[#fd7e02]'
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.name}
                      {isActive && (
                        <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#fd7e02]" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* RIGHT SECTION */}
            <div className="flex shrink-0 items-center gap-3">

              <Link
                to="/whole-sale-cart"
                className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-300 transition hover:border-[#fd7e02]/40 hover:bg-[#fd7e02]/10 hover:text-[#fd7e02]"
                aria-label="Wholesale cart"
              >
                <ShoppingCart size={19} />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#fd7e02] px-1 text-[9px] font-black text-black">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Button
                onClick={() => setShowLogoutModal(true)}
                variant="outlined"
                sx={{
                  textTransform: 'none',
                  color: 'white',
                  borderColor: 'white',
                }}
              >
                Sign Out
              </Button>

              {/* MOBILE MENU */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white transition hover:border-[#fd7e02]/40 hover:text-[#fd7e02] lg:hidden"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

            </div>
          </div>

          {/* MOBILE NAVIGATION */}
          {mobileOpen && (
            <nav className="border-t border-white/10 py-4 lg:hidden">
              <div className="flex flex-col gap-1">
                {menuItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-4 py-3 text-sm font-semibold transition ${
                        isActive
                          ? 'bg-[#fd7e02]/10 text-[#fd7e02]'
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>
            </nav>
          )}

        </div>
      </header>

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-2xl">

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fd7e02]/10 text-[#fd7e02]">
              <LogOut size={23} />
            </div>

            <h2 className="text-xl font-bold text-white">
              Sign out?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              Are you sure you want to sign out of your MachLuxe Wholesale account?
              You will need to sign in again to access your dashboard.
            </p>

            <div className="mt-7 flex gap-3">

              <button
                type="button"
                disabled={isLoggingOut}
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-lg border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isLoggingOut}
                onClick={handleLogout}
                className="flex-1 rounded-lg bg-[#fd7e02] px-4 py-3 text-sm font-bold text-black transition hover:bg-[#e97000] disabled:opacity-50"
              >
                {isLoggingOut ? 'Signing out...' : 'Yes, Sign Out'}
              </button>

            </div>
          </div>
        </div>
      )}
    </>
  )
}
