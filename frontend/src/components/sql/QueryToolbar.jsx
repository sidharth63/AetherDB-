import { motion } from "framer-motion";
import {
  Play,
  Sparkles,
  Wand2,
  Download,
  Clock3,
} from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";

export default function QueryToolbar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="p-6">

        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">

          {/* Left */}

          <div className="flex flex-wrap gap-4">

            <Button>

              <Play size={18} />

              Execute Query

            </Button>

            <Button variant="secondary">

              <Sparkles size={18} />

              Explain with AI

            </Button>

            <Button variant="secondary">

              <Wand2 size={18} />

              Format SQL

            </Button>

            <Button variant="secondary">

              <Download size={18} />

              Export CSV

            </Button>

          </div>

          {/* Right */}

          <div className="flex flex-wrap items-center gap-5">

            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-5 py-3">

              <p className="text-xs uppercase tracking-wider text-emerald-300">
                Status
              </p>

              <p className="mt-1 font-semibold text-white">
                Ready
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3">

              <div className="flex items-center gap-2">

                <Clock3
                  size={18}
                  className="text-blue-400"
                />

                <div>

                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Last Runtime
                  </p>

                  <p className="font-semibold">
                    12 ms
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </Card>
    </motion.div>
  );
}