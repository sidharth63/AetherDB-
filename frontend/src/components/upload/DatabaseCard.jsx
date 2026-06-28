import { motion } from "framer-motion";
import {
  Database,
  Table2,
  HardDrive,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";

export default function DatabaseCard({
  database = {
    name: "sample_database.db",
    tables: 18,
    size: "2.4 MB",
    uploadedAt: "Just now",
    status: "Ready",
  },
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
    >
      <Card className="group p-6">

        <div className="flex items-start justify-between">

          <div className="flex items-center gap-4">

            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4">

              <Database
                size={28}
                className="text-blue-400"
              />

            </div>

            <div>

              <h2 className="text-lg font-semibold break-all">
                {database.name}
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Uploaded {database.uploadedAt}
              </p>

            </div>

          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">

            <CheckCircle2
              size={15}
              className="text-emerald-400"
            />

            <span className="text-xs font-medium text-emerald-300">
              {database.status}
            </span>

          </div>

        </div>

        <div className="my-6 h-px bg-white/10" />

        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

            <div className="flex items-center gap-2 text-slate-400">

              <Table2 size={18} />

              <span className="text-sm">
                Tables
              </span>

            </div>

            <h3 className="mt-3 text-2xl font-bold">
              {database.tables}
            </h3>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

            <div className="flex items-center gap-2 text-slate-400">

              <HardDrive size={18} />

              <span className="text-sm">
                Size
              </span>

            </div>

            <h3 className="mt-3 text-2xl font-bold">
              {database.size}
            </h3>

          </div>

        </div>

        <Button className="mt-6 w-full">

          Open Workspace

          <ArrowRight size={18} />

        </Button>

      </Card>
    </motion.div>
  );
}