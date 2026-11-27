
import { Outlet } from "react-router-dom";
import NavBar from "../NavBar/NavBar";

function AppLayout() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-white">

      {/* Fixed Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 w-full bg-white">
        <NavBar />
      </header>

      {/* Main Content */}
      <main className="relative z-10 min-h-[70vh] bg-transparent pt-16 sm:pt-20">

        {/* Background Bubbles */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

          {/* Large amber bubble */}
          <div className="absolute -left-32 top-40 h-48 w-48 rounded-full bg-[#fd7e02]/15 blur-2xl sm:h-80 sm:w-80 sm:bg-[#fd7e02]/20" />

          {/* Black bubble */}
          <div className="absolute -right-28 top-32 h-44 w-44 rounded-full bg-black/[0.05] blur-2xl sm:h-72 sm:w-72 sm:bg-black/[0.08]" />

          {/* Small amber bubble */}
          <div className="absolute right-[12%] top-[55%] h-20 w-20 rounded-full bg-[#fd7e02]/10 blur-xl sm:right-[18%] sm:h-32 sm:w-32 sm:bg-[#fd7e02]/15" />

          {/* Large black bubble */}
          <div className="absolute -left-24 bottom-10 h-40 w-40 rounded-full bg-black/[0.04] blur-2xl sm:h-64 sm:w-64 sm:bg-black/[0.06]" />

          {/* Amber bubble */}
          <div className="absolute -right-24 bottom-[-60px] h-48 w-48 rounded-full bg-[#fd7e02]/15 blur-2xl sm:h-80 sm:w-80 sm:bg-[#fd7e02]/20" />

          {/* Decorative bubbles - hidden on small screens */}
          <div className="absolute left-[25%] top-[30%] hidden h-7 w-7 rounded-full bg-[#fd7e02]/30 sm:block" />

          <div className="absolute right-[35%] top-[80%] hidden h-5 w-5 rounded-full bg-black/15 sm:block" />

          <div className="absolute right-[10%] top-[45%] h-7 w-7 rounded-full bg-[#fd7e02]/20 sm:h-12 sm:w-12 sm:bg-[#fd7e02]/25" />

        </div>

        {/* Route Content */}
        <div className="relative z-10">
          <Outlet />
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200 bg-white/95 py-5 backdrop-blur-sm sm:py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-slate-500 sm:text-sm">
            © {new Date().getFullYear()} MachLuxe. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default AppLayout;
