import { motion } from "framer-motion";

export default function LoginCard({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        relative
        w-full
        max-w-md
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-2xl
        shadow-[0_0_60px_rgba(59,130,246,0.18)]
      "
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-400/10" />

      {/* Top Glow Line */}
      <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-70" />

      <div className="relative z-10 p-10">
        {children}
      </div>
    </motion.div>
  );
}