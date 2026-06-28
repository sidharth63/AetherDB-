import { motion } from "framer-motion";
import Card from "./Card";

export default function StatCard({
  title,
  value,
  icon,
}) {
  const Icon = icon;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
    >
      <Card className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.03] to-transparent p-6 transition-all duration-300 hover:border-blue-500/30 hover:shadow-[0_20px_60px_rgba(37,99,235,0.18)]">

        {/* Glow */}
        <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20" />

        <div className="relative flex items-start justify-between">

          <div>

            <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
              {title}
            </span>

            <h2 className="mt-4 text-5xl font-bold tracking-tight">
              {value}
            </h2>

            <div className="mt-6 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              <span className="text-sm text-slate-400">
                Ready for activity
              </span>
            </div>

          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 backdrop-blur-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-500/20">

            <Icon
              size={28}
              className="text-blue-400"
            />

          </div>

        </div>

      </Card>
    </motion.div>
  );
}