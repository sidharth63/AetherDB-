import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  Table2,
  Rows3,
  Database,
} from "lucide-react";

import Card from "../ui/Card";
import ColumnRow from "./ColumnRow";

export default function TableCard({
  table,
}) {
  const [expanded, setExpanded] = useState(true);

  return (
    <Card className="overflow-hidden">

      {/* Header */}

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-6 text-left transition hover:bg-white/[0.03]"
      >
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-5">

            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4">

              <Table2
                size={26}
                className="text-blue-400"
              />

            </div>

            <div>

              <h2 className="text-xl font-semibold">
                {table.name}
              </h2>

              <p className="mt-1 text-slate-400">
                Database Table
              </p>

            </div>

          </div>

          <div className="flex items-center gap-3">

            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2">

              <div className="flex items-center gap-2 text-sm text-slate-300">

                <Rows3 size={16} />

                {table.columns.length} Columns

              </div>

            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2">

              <div className="flex items-center gap-2 text-sm text-slate-300">

                <Database size={16} />

                {table.rows}

              </div>

            </div>

            <div className="rounded-xl bg-white/[0.05] p-3">

              {expanded ? (
                <ChevronDown size={20} />
              ) : (
                <ChevronRight size={20} />
              )}

            </div>

          </div>

        </div>

      </button>

      {/* Columns */}

      <AnimatePresence>

        {expanded && (

          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: .25,
            }}
          >

            <div className="space-y-4 border-t border-white/10 p-6">

              {table.columns.map((column) => (

                <ColumnRow
                  key={column.name}
                  column={column}
                />

              ))}

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </Card>
  );
}