import { motion } from "framer-motion";
import {
  KeyRound,
  Link2,
  Circle,
} from "lucide-react";

export default function ColumnRow({
  column,
}) {
  const {
    name,
    type,
    nullable,
    primaryKey,
    foreignKey,
    defaultValue,
  } = column;

  return (
    <motion.div
      whileHover={{
        x: 4,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
        group
        flex
        flex-col
        gap-4
        rounded-2xl
        border
        border-white/5
        bg-white/[0.02]
        p-5
        transition-all
        duration-300
        hover:border-blue-500/20
        hover:bg-white/[0.04]
        lg:flex-row
        lg:items-center
        lg:justify-between
      "
    >
      {/* Left */}

      <div className="flex items-center gap-4">

        <div className="rounded-xl bg-white/[0.05] p-3">

          <Circle
            size={14}
            className="text-blue-400 fill-blue-400"
          />

        </div>

        <div>

          <h3 className="font-semibold text-white">
            {name}
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Database Column
          </p>

        </div>

      </div>

      {/* Right */}

      <div className="flex flex-wrap items-center gap-3">

        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
          {type}
        </span>

        {primaryKey && (
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
            <KeyRound size={14} />
            Primary Key
          </span>
        )}

        {foreignKey && (
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            <Link2 size={14} />
            Foreign Key
          </span>
        )}

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            nullable
              ? "border border-slate-500/20 bg-slate-500/10 text-slate-300"
              : "border border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
          }`}
        >
          {nullable ? "Nullable" : "Required"}
        </span>

        {defaultValue && (
          <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-slate-300">
            Default: {defaultValue}
          </span>
        )}

      </div>
    </motion.div>
  );
}