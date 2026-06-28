import { motion } from "framer-motion";
import { Table2 } from "lucide-react";

import SchemaSearch from "../components/schema/SchemaSearch";
import SchemaTables from "../components/schema/SchemaTables";

export default function SchemaExplorer() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}

      <section>
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
          <Table2 size={16} />
          Database Schema
        </span>

        <h1 className="mt-6 text-5xl font-bold tracking-tight">
          Schema Explorer
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-400">
          Browse tables, inspect columns, understand relationships and explore
          your database structure with a modern visual interface.
        </p>
      </section>

      {/* Search */}

      <SchemaSearch />

      {/* Tables */}

      <SchemaTables />
    </motion.div>
  );
}