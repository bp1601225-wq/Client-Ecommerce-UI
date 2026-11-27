
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import WholesaleNavBar from "../NavBar/WholesaleNavBar";

function WholesaleLayout() {
  const bubbles = [
    { size: 110, left: "5%", top: "18%", duration: 8, delay: 0 },
    { size: 65, left: "25%", top: "65%", duration: 10, delay: 1 },
    { size: 145, left: "75%", top: "15%", duration: 12, delay: 2 },
    { size: 80, left: "88%", top: "55%", duration: 9, delay: 1 },
    { size: 55, left: "48%", top: "35%", duration: 7, delay: 3 },
    { size: 125, left: "15%", top: "82%", duration: 11, delay: 2 },
    { size: 75, left: "65%", top: "78%", duration: 9, delay: 1 },
    { size: 45, left: "92%", top: "88%", duration: 8, delay: 3 },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-white">

      {/* VISIBLE ANIMATED BUBBLES */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

        {bubbles.map((bubble, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: [0, -35, 0, 25, 0],
              x: [0, 15, -15, 0],
            }}
            transition={{
              opacity: { duration: 1 },
              y: {
                duration: bubble.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: bubble.delay,
              },
              x: {
                duration: bubble.duration + 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: bubble.delay,
              },
            }}
            style={{
              width: bubble.size,
              height: bubble.size,
              left: bubble.left,
              top: bubble.top,
            }}
            className="absolute rounded-full border-2 border-[#FD7E02]/50 bg-[#FD7E02]/15 shadow-[inset_0_0_20px_rgba(253,126,2,0.12),0_0_25px_rgba(253,126,2,0.12)]"
          >
            <div className="absolute left-[20%] top-[15%] h-[22%] w-[22%] rounded-full bg-white/80 blur-[2px]" />
          </motion.div>
        ))}

        {/* Orange glowing background circles */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-orange-400 blur-[100px]"
        />

        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -right-32 bottom-10 h-[420px] w-[420px] rounded-full bg-[#FD7E02] blur-[110px]"
        />
      </div>

      {/* PAGE CONTENT */}
      <div className="relative z-10">

        <WholesaleNavBar />

        <main className="min-h-[70vh] bg-transparent">
          <Outlet />
        </main>

        {/* FOOTER */}
        <footer className="border-t border-[#E2E8F0] bg-white/85 py-6 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
              <p className="text-sm text-slate-500">
                © {new Date().getFullYear()} MachLuxe Wholesale. All rights reserved.
              </p>

              <div className="flex items-center gap-5 text-sm text-slate-500">
                <a
                  href="/delivery-returns"
                  className="transition hover:text-[#FD7E02]"
                >
                  Delivery & Returns
                </a>

                <a
                  href="/whole-sale-support"
                  className="transition hover:text-[#FD7E02]"
                >
                  Support
                </a>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}

export default WholesaleLayout;
