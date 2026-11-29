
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
       
{/* Background Bubbles */}
<div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

  {/* Large amber bubble */}
  <div className="absolute -left-24 top-32 h-72 w-72 rounded-full bg-[#fd7e02]/15 sm:h-96 sm:w-96" />

  {/* Black bubble */}
  <div className="absolute -right-24 top-40 h-64 w-64 rounded-full bg-black/[0.07] sm:h-80 sm:w-80" />

  {/* Small amber bubble */}
  <div className="absolute right-[10%] top-[50%] h-40 w-40 rounded-full bg-[#fd7e02]/15 sm:h-52 sm:w-52" />

  {/* Large black bubble */}
  <div className="absolute -left-20 bottom-10 h-64 w-64 rounded-full bg-black/[0.06] sm:h-80 sm:w-80" />

  {/* Bottom amber bubble */}
  <div className="absolute -right-24 bottom-[-40px] h-72 w-72 rounded-full bg-[#fd7e02]/20 sm:h-96 sm:w-96" />

  {/* Small decorative circles */}
  <div className="absolute left-[25%] top-[30%] h-8 w-8 rounded-full bg-[#fd7e02]/35" />

  <div className="absolute right-[35%] top-[80%] h-6 w-6 rounded-full bg-black/15" />

  <div className="absolute right-[10%] top-[45%] h-12 w-12 rounded-full bg-[#fd7e02]/30" />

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
