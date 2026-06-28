import { motion } from "framer-motion";
import { Database, Upload, ArrowRight } from "lucide-react";

import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import Button from "../ui/Button";

export default function RecentDatabases() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
    >
      <Card className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.03] to-transparent p-7">

        {/* Background Glow */}
        <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20" />

        <div className="relative">

          {/* Header */}
          <div className="mb-8 flex items-center justify-between">

            <div>

              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                Workspace
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                Recent Databases
              </h2>

            </div>

            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-3 backdrop-blur-xl">
              <Database
                size={24}
                className="text-blue-400"
              />
            </div>

          </div>

          {/* Empty State */}
          <EmptyState
            title="No databases yet"
            description="Upload your first SQLite database to start exploring schemas, running SQL queries and unlocking AI-powered insights."
          />

          {/* Footer */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">

            <div>

              <p className="font-medium">
                Ready to get started?
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Import a SQLite database and begin exploring your data in seconds.
              </p>

            </div>

            <Button>
              <Upload size={18} />
              Upload Database
              <ArrowRight size={18} />
            </Button>

          </div>

        </div>

      </Card>
    </motion.div>
  );
}