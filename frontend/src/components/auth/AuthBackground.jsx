import { motion } from "framer-motion";

export default function AuthBackground({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712]">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-[#081225] to-[#030712]" />

      {/* Animated Blob 1 */}
      <motion.div
        animate={{
          x: [0, 120, 0],
          y: [0, -80, 0],
          scale: [1, 1.25, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-blue-600/30 blur-[140px]"
      />

      {/* Animated Blob 2 */}
      <motion.div
        animate={{
          x: [0, -120, 0],
          y: [0, 100, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-0 h-[34rem] w-[34rem] rounded-full bg-indigo-500/20 blur-[160px]"
      />

      {/* Animated Blob 3 */}
      <motion.div
        animate={{
          y: [0, -80, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[140px]"
      />

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#3b82f620,transparent_60%)]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        {children}
      </div>

    </div>
  );
}