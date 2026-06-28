import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../ui/Button";

export default function HeroBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-950 via-slate-900 to-purple-950 p-10"
    >
      <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="absolute -bottom-24 left-20 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />

      <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
        <Sparkles size={16} />
        AI Powered Database Workspace
      </span>

      <h1 className="mt-8 max-w-4xl text-6xl font-bold leading-tight tracking-tight">
        Explore databases.
        <br />
        Query with confidence.
        <br />
        Chat with AI.
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-slate-300">
        Upload SQLite databases, inspect schemas, execute SQL safely and unlock
        AI-powered insights.
      </p>

      <Button className="mt-8">
        Upload Database
        <ArrowRight size={18} />
      </Button>
    </motion.div>
  );
}