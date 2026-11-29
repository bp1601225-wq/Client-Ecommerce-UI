import { motion } from "framer-motion";
import Logo from "../../../assets/logo.png" // Update to your logo path

function FullScreenLoader({message}:any) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-transparent">
      <div className="flex flex-col items-center gap-5">

        {/* Pulsing Logo */}
        <motion.img
          src={Logo}
          alt="MachLuxe"
          className="w-28 h-28 object-contain"
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Loading Indicator */}
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FD7E02] animate-bounce" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#FD7E02] animate-bounce [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#FD7E02] animate-bounce [animation-delay:300ms]" />
        </div>

        <p className="text-[11px] font-medium tracking-[3px] uppercase">
          Generating {message} ....
        </p>

      </div>
    </div>
  );
}

export default FullScreenLoader;