
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@mui/material";
import {
  Menu,
  X,
  ArrowUpRight,
  ShoppingBag,
  ChevronDown,
} from "lucide-react";
import { NavItems } from "./NavItems";
import Logo from "../../assets/logo.png";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();

  const visibleLinks = NavItems.slice(0, 4);
  const moreLinks = NavItems.slice(4);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when mobile menu is open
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
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative z-50 w-full bg-white"
    >
      {/* Announcement Bar */}
      <div className="bg-black px-3 py-2 text-center">
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[10px] tracking-wide sm:text-xs">
          {/* <span className="font-bold tracking-wider text-[#fd7e02]">
            SPECIAL OFFER
          </span>

          <span className="hidden text-white/40 sm:inline">|</span>

          <span className="text-white/90">
            Free delivery on orders above GH₵500
          </span> */}
        </p>
      </div>

      {/* Main Navbar */}
      <div className="border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-5 sm:py-4 lg:px-8">

          {/* Logo */}
          <Link
            to="/"
            className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
          >
            <img
              src={Logo}
              alt="MachLuxe logo"
              className="h-8 w-8 shrink-0 object-contain sm:h-10 sm:w-10"
            />

            <div className="min-w-0">
              <span className="block truncate text-base font-extrabold tracking-tight text-black sm:text-xl">
                MachLuxe
                <span className="text-[#fd7e02]"> Shoes and Bags</span>
              </span>

              <span className="block text-[8px] font-medium uppercase tracking-[0.15em] text-slate-500 sm:text-[9px] sm:tracking-[0.2em]">
                Shop with confidence
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
            {visibleLinks.map((item) => {
              const active = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative whitespace-nowrap py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-[#fd7e02]"
                      : "text-slate-600 hover:text-[#fd7e02]"
                  }`}
                >
                  {item.name}

                  {active && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#fd7e02]"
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
                  className={`flex items-center gap-1 whitespace-nowrap py-2 text-sm font-medium transition-colors ${
                    isMoreActive
                      ? "text-[#fd7e02]"
                      : "text-slate-600 hover:text-[#fd7e02]"
                  }`}
                >
                  More
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${
                      moreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {moreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 top-full mt-3 w-52 overflow-hidden rounded-xl border border-slate-100 bg-white py-2 shadow-xl"
                    >
                      {moreLinks.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={`block px-4 py-3 text-sm transition ${
                            location.pathname === item.path
                              ? "bg-orange-50 font-semibold text-[#fd7e02]"
                              : "text-slate-600 hover:bg-orange-50 hover:text-[#fd7e02]"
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

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">

            {/* Cart */}
            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="flex items-center gap-1.5 rounded-lg p-2 text-black transition hover:bg-orange-50 hover:text-[#fd7e02] sm:gap-2"
            >
              <ShoppingBag size={19} />

              <span className="hidden text-sm font-semibold sm:inline">
                Cart
              </span>
            </Link>

            {/* Desktop Explore Button */}
            <Button
              component={Link}
              to="/products"
              variant="contained"
              endIcon={<ArrowUpRight size={16} />}
              sx={{
                display: { xs: "none", sm: "none", md: "inline-flex" },
                textTransform: "none",
                whiteSpace: "nowrap",
                backgroundColor: "#000",
                color: "#fd7e02",
                borderRadius: "8px",
                px: 2,
                py: 1,
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#fd7e02",
                  color: "#000",
                  boxShadow: "none",
                },
              }}
            >
              Explore Store
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="rounded-lg p-2 text-black transition hover:bg-orange-50 hover:text-[#fd7e02] lg:hidden"
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Menu */}
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute left-0 top-full z-50 max-h-[calc(100dvh-100px)] w-full overflow-y-auto border-b border-slate-200 bg-white shadow-xl lg:hidden"
            >
              <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">

                {/* Menu heading */}
                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-sm font-bold text-black">
                      Explore MachLuxe
                    </p>
                    <p className="text-xs text-slate-500">
                      Discover shoes, bags and more.
                    </p>
                  </div>

                  <ShoppingBag size={20} className="text-[#fd7e02]" />
                </div>

                {/* Links */}
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {NavItems.map((item, index) => {
                    const active = location.pathname === item.path;

                    return (
                      <motion.div
                        key={item.path}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.025 }}
                      >
                        <Link
                          to={item.path}
                          onClick={() => setMenuOpen(false)}
                          className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition ${
                            active
                              ? "bg-orange-50 text-[#fd7e02]"
                              : "text-slate-700 hover:bg-orange-50 hover:text-[#fd7e02]"
                          }`}
                        >
                          {item.name}

                          {active && (
                            <span className="h-2 w-2 rounded-full bg-[#fd7e02]" />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Mobile Explore Button */}
                <Button
                  component={Link}
                  to="/products"
                  onClick={() => setMenuOpen(false)}
                  fullWidth
                  variant="contained"
                  endIcon={<ArrowUpRight size={17} />}
                  sx={{
                    mt: 3,
                    py: 1.4,
                    backgroundColor: "#000",
                    color: "#fd7e02",
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: "9px",
                    boxShadow: "none",
                    "&:hover": {
                      backgroundColor: "#fd7e02",
                      color: "#000",
                      boxShadow: "none",
                    },
                  }}
                >
                  Explore Store
                </Button>

                <p className="mt-4 text-center text-[10px] text-slate-400">
                  © {new Date().getFullYear()} MachLuxe Shoes and Bags
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default NavBar;
