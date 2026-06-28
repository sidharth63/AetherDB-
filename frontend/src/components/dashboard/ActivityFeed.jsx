import { motion } from "framer-motion";
import {
  Sparkles,
  Database,
  Bot,
  Clock3,
} from "lucide-react";

import Card from "../ui/Card";

const activities = [
  {
    title: "Workspace Created",
    description: "Your AetherDB workspace has been initialized successfully.",
    time: "Just now",
    icon: Sparkles,
    color: "bg-violet-500/15 text-violet-400 border-violet-500/20",
  },
  {
    title: "Waiting for Database",
    description: "Upload a SQLite database to unlock schema exploration.",
    time: "Pending",
    icon: Database,
    color: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  },
  {
    title: "AI Copilot Online",
    description: "AI Assistant is ready to answer database questions.",
    time: "Online",
    icon: Bot,
    color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  },
];

export default function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2 }}
    >
      <Card className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.03] to-transparent p-7">

        {/* Glow */}
        <div className="absolute -left-20 -top-20 h-52 w-52 rounded-full bg-purple-500/10 blur-3xl transition-all duration-500 group-hover:bg-purple-500/20" />

        <div className="relative">

          <div className="mb-8 flex items-center justify-between">

            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Timeline
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                Recent Activity
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3">
              <Clock3
                size={22}
                className="text-slate-300"
              />
            </div>

          </div>

          <div className="space-y-5">

            {activities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.12 * index,
                  }}
                  className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
                >

                  <div
                    className={`rounded-2xl border p-3 ${item.color}`}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="flex-1">

                    <div className="flex items-center justify-between">

                      <h3 className="font-semibold">
                        {item.title}
                      </h3>

                      <span className="text-xs text-slate-500">
                        {item.time}
                      </span>

                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>

                  </div>

                </motion.div>
              );
            })}

          </div>

        </div>

      </Card>
    </motion.div>
  );
}