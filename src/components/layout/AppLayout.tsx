
import { Link, Outlet } from "react-router-dom";
import NavBar from "../NavBar/NavBar";
import { ArrowRight, TrendingDown } from "lucide-react";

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
<footer className="relative border-t border-black/[0.06] bg-white">
  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 sm:flex-row lg:px-10">

    <p className="text-[12px] tracking-wide text-neutral-400">
      © {new Date().getFullYear()} <span className="font-semibold text-neutral-800">MachLuxe</span>.
      All rights reserved.
    </p>

    <Link
      to="/login"
      className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-wide text-neutral-400 transition-colors duration-300 hover:text-[#fd7e02]"
    >
      Admin
      <TrendingDown
        size={13}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>

  </div>
</footer>
```


    </div>
  );
}

export default AppLayout;
