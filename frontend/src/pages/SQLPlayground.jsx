import { motion } from "framer-motion";
import { TerminalSquare } from "lucide-react";

import SQLEditor from "../components/sql/SQLEditor";
import QueryToolbar from "../components/sql/QueryToolbar";
import QueryStats from "../components/sql/QueryStats";
import ResultTable from "../components/sql/ResultTable";
import QueryHistory from "../components/sql/QueryHistory";

export default function SQLPlayground() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}

      <section>

        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">

          <TerminalSquare size={16} />

          SQL Workspace

        </span>

        <h1 className="mt-6 text-5xl font-bold tracking-tight">

          SQL Playground

        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-400">

          Execute SQL queries, inspect results, optimize performance
          and interact with your database safely.

        </p>

      </section>

      <SQLEditor />

      <QueryToolbar />

      <QueryStats />

      <ResultTable />

      <QueryHistory />

    </motion.div>
  );
}