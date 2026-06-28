import { motion } from "framer-motion";
import {
  Timer,
  Table2,
  Database,
  Activity,
} from "lucide-react";

import Card from "../ui/Card";

const stats = [
  {
    title: "Execution Time",
    value: "12 ms",
    icon: Timer,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    title: "Rows Returned",
    value: "128",
    icon: Table2,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    title: "Database",
    value: "SQLite",
    icon: Database,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    title: "Query Cost",
    value: "Low",
    icon: Activity,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
];

export default function QueryStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <Card className="group p-6">

              <div className="flex items-start justify-between">

                <div>

                  <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-4 text-4xl font-bold tracking-tight">
                    {stat.value}
                  </h2>

                  <div className="mt-5 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />

                    <span className="text-sm text-slate-400">
                      Updated just now
                    </span>
                  </div>

                </div>

                <div
                  className={`rounded-2xl border p-4 transition-all duration-300 group-hover:scale-110 ${stat.bg} ${stat.border}`}
                >
                  <Icon
                    size={28}
                    className={stat.color}
                  />
                </div>

              </div>

            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}