import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  ShoppingBag,
  X,
} from "lucide-react";

import { NavItems } from "./NavItems";
import Logo from "../../assets/logo.png";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();

  const visibleLinks = NavItems.slice(0, 5);
  const moreLinks = NavItems.slice(6);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isMoreActive = moreLinks.some(
    (item) => location.pathname === item.path
  );

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative z-50 w-full bg-white"
    >
      {/* Main Navigation */}
      <div className="border-b border-slate-100/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3.5 sm:px-7 lg:px-12">

          {/* Brand */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <motion.img
              src={Logo}
              alt="MachLuxe"
              whileHover={{ rotate: -5, scale: 1.04 }}
              transition={{ duration: 0.25 }}
              className="h-9 w-9 object-contain sm:h-11 sm:w-11"
            />

            <div>
              <span className="block text-[17px] font-black leading-none tracking-tight text-slate-950 sm:text-xl">
                MachLuxe<span className="text-[#fd7e02]">.</span>
              </span>

              <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.22em] text-slate-400 sm:text-[9px]">
                Shop with confidence
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {visibleLinks.map((item) => {
              const active = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative py-3 text-[13px] font-semibold transition-colors duration-200 xl:text-sm ${
                    active
                      ? "text-[#e87500]"
                      : "text-slate-600 hover:text-black"
                  }`}
                >
                  {item.name}

                  {active && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute -bottom-0.5 left-0 h-[2px] w-full rounded-full bg-[#fd7e02]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}

            {moreLinks.length > 0 && (
              <div className="relative">
                <button
                  onClick={() => setMoreOpen(!moreOpen)}
                  aria-expanded={moreOpen}
                  className={`flex items-center gap-1.5 py-3 text-[13px] font-semibold transition-colors ${
                    isMoreActive || moreOpen
                      ? "text-[#e87500]"
                      : "text-slate-600 hover:text-black"
                  }`}
                >
                  More
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${
                      moreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {moreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-xl border border-slate-100 bg-white p-2 shadow-[0_16px_45px_rgba(0,0,0,0.09)]"
                    >
                      {moreLinks.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={`block rounded-lg px-4 py-3 text-[13px] font-medium transition ${
                            location.pathname === item.path
                              ? "bg-orange-50 text-[#e87500]"
                              : "text-slate-600 hover:bg-slate-50 hover:text-black"
                          }`}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="group flex h-10 items-center gap-2 rounded-lg px-2.5 text-slate-800 transition hover:bg-orange-50 hover:text-[#e87500]"
            >
              <ShoppingBag size={19} strokeWidth={1.8} />
              <span className="hidden text-[13px] font-semibold sm:inline">
                Cart
              </span>
            </Link>

            <Link
              to="/products"
              className="hidden items-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-[13px] font-bold text-amber-500 transition-all duration-300 hover:bg-[#fd7e02] hover:text-black md:inline-flex"
            >
              Explore Store
              <ArrowUpRight size={16} />
            </Link>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 text-black transition hover:bg-orange-50 hover:text-[#e87500] lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  {menuOpen ? <X size={21} /> : <Menu size={21} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute left-0 top-full z-50 max-h-[calc(100dvh-75px)] w-full overflow-y-auto border-b border-slate-100 bg-white shadow-[0_20px_40px_rgba(0,0,0,0.08)] lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">

              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-950">
                    Explore MachLuxe
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Discover your next favourite style.
                  </p>
                </div>

                <ShoppingBag size={21} className="text-[#fd7e02]" />
              </div>

              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {NavItems.map((item, index) => {
                  const active = location.pathname === item.path;

                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.035 }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-4 py-3.5 text-[13px] font-semibold transition ${
                          active
                            ? "bg-orange-50 text-[#e87500]"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {item.name}

                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#fd7e02]" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <Link
                to="/products"
                onClick={() => setMenuOpen(false)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-black py-3.5 text-sm font-bold text-white transition hover:bg-[#fd7e02] hover:text-black"
              >
                Explore Store
                <ArrowUpRight size={17} />
              </Link>

              <p className="mt-6 text-center text-[10px] font-medium tracking-wide text-slate-400">
                © {new Date().getFullYear()} MachLuxe. All rights reserved.
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default NavBar;