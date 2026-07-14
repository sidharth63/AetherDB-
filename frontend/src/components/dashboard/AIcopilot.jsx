import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  BrainCircuit,
  Database,
  Terminal,
} from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";

const suggestions = [
  {
    icon: Database,
    text: "Explain my database schema",
  },
  {
    icon: Terminal,
    text: "Generate an optimized SQL query",
  },
  {
    icon: BrainCircuit,
    text: "Summarize this database",
  },
];

export default function AICopilot() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25 }}
    >
      <Card className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-950/40 via-slate-900 to-purple-950/40 p-8">

        {/* Animated Glow */}
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 10,
            ease: "easeInOut",
          }}
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 15, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 12,
            ease: "easeInOut",
          }}
          className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"
        />

        <div className="relative">

          {/* Header */}

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-5">

              <div className="rounded-3xl border border-blue-500/20 bg-blue-500/10 p-5 backdrop-blur-xl">

                <Sparkles
                  size={34}
                  className="text-blue-400"
                />

              </div>

              <div>

                <span className="text-xs uppercase tracking-[0.28em] text-blue-300">
                  AI Copilot
                </span>

                <h2 className="mt-3 text-4xl font-bold tracking-tight">
                  Ask Aether
                </h2>

                <p className="mt-4 max-w-2xl text-slate-300 leading-relaxed">
                  Generate SQL, understand schemas, summarize tables,
                  discover insights and interact with your database
                  using natural language.
                </p>

              </div>

            </div>

            <Button onClick={() => navigate("/chat")}>
              Open AI Assistant
              <ArrowRight size={18} />
            </Button>

          </div>

          {/* Suggested Prompts */}

          <div className="mt-10">

            <p className="mb-5 text-sm uppercase tracking-[0.2em] text-slate-500">
              Suggested Prompts
            </p>

            <div className="grid gap-4 md:grid-cols-3">

              {suggestions.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.button
                    key={item.text}
                    whileHover={{ y: -4 }}
                    onClick={() =>
                      navigate("/chat", {
                        state: {
                          prompt: item.text,
                        },
                      })
                    }
                    className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition-all duration-300 hover:border-blue-500/30 hover:bg-white/[0.06]"
                  >

                    <div className="mb-4 inline-flex rounded-xl bg-blue-500/10 p-3">

                      <Icon
                        size={22}
                        className="text-blue-400"
                      />

                    </div>

                    <p className="font-medium text-slate-100">
                      {item.text}
                    </p>

                  </motion.button>
                );
              })}

            </div>

          </div>

        </div>

      </Card>
    </motion.div>
  );
}