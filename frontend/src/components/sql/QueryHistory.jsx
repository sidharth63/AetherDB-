import { motion } from "framer-motion";
import {
  History,
  Clock3,
  Play,
  ChevronRight,
} from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";

const history = [
  {
    query: "SELECT * FROM users LIMIT 100;",
    time: "Just now",
    duration: "12 ms",
  },
  {
    query: "SELECT COUNT(*) FROM products;",
    time: "5 min ago",
    duration: "8 ms",
  },
  {
    query: "SELECT * FROM orders WHERE status='Pending';",
    time: "18 min ago",
    duration: "15 ms",
  },
  {
    query: "UPDATE users SET active = 1;",
    time: "Yesterday",
    duration: "21 ms",
  },
];

export default function QueryHistory() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="overflow-hidden">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-violet-500/10 p-3">

              <History
                size={22}
                className="text-violet-400"
              />

            </div>

            <div>

              <h2 className="text-lg font-semibold">
                Query History
              </h2>

              <p className="text-sm text-slate-400">
                Recently executed SQL queries
              </p>

            </div>

          </div>

          <Button variant="secondary">

            View All

            <ChevronRight size={18} />

          </Button>

        </div>

        <div className="divide-y divide-white/5">

          {history.map((item, index) => (

            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: -15,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: index * 0.08,
              }}
              className="group flex items-center justify-between px-6 py-5 transition hover:bg-white/[0.03]"
            >

              <div className="flex items-start gap-4">

                <div className="mt-1 rounded-xl bg-blue-500/10 p-3">

                  <Play
                    size={16}
                    className="text-blue-400"
                  />

                </div>

                <div>

                  <code className="font-mono text-sm text-slate-200">
                    {item.query}
                  </code>

                  <div className="mt-2 flex items-center gap-5 text-sm text-slate-500">

                    <span className="flex items-center gap-2">

                      <Clock3 size={14} />

                      {item.time}

                    </span>

                    <span>

                      {item.duration}

                    </span>

                  </div>

                </div>

              </div>

              <Button variant="ghost">

                Run Again

              </Button>

            </motion.div>

          ))}

        </div>

      </Card>
    </motion.div>
  );
}