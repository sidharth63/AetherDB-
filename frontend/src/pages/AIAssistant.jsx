import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import axios from "axios";

import {
  Bot,
  Send,
  Sparkles,
  Database,
  Terminal,
  BrainCircuit,
  User,
} from "lucide-react";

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

export default function AIAssistant() {
  const location = useLocation();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text:
        "👋 Welcome to AetherDB AI.\n\nAsk me anything about your database, schema, SQL queries or insights.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    if (location.state?.prompt) {
      setMessage(location.state.prompt);
    }
  }, [location.state]);

  async function sendMessage(customMessage = null) {
    const prompt = customMessage || message;

    if (!prompt.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: prompt,
      },
    ]);

    setLoading(true);

    setMessage("");

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/chat/",
        {
          message: prompt,
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: res.data.response,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "❌ Unable to connect to AetherDB backend.",
        },
      ]);
    }

    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-7xl p-8">

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 shadow-2xl overflow-hidden"
      >

        {/* HEADER */}

        <div className="border-b border-white/10 p-8">

          <div className="flex items-center gap-5">

            <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 p-4">

              <Sparkles
                size={34}
                className="text-white"
              />

            </div>

            <div>

              <h1 className="text-4xl font-bold text-white">

                AetherDB AI Assistant

              </h1>

              <p className="mt-2 text-slate-400">

                Your intelligent database copilot

              </p>

            </div>

          </div>

        </div>

        {/* SUGGESTIONS */}

        <div className="border-b border-white/10 p-6">

          <div className="grid gap-4 md:grid-cols-3">

            {suggestions.map((item) => {

              const Icon = item.icon;

              return (

                <motion.button
                  key={item.text}
                  whileHover={{
                    scale: 1.03,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  onClick={() => sendMessage(item.text)}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left transition hover:border-blue-500 hover:bg-blue-500/10"
                >

                  <Icon
                    size={22}
                    className="mb-3 text-blue-400"
                  />

                  <p className="font-medium text-white">

                    {item.text}

                  </p>

                </motion.button>

              );

            })}

          </div>

        </div>         {/* CHAT AREA */}

        <div className="h-[520px] overflow-y-auto p-8 space-y-6 bg-gradient-to-b from-transparent to-slate-950/40">

          <AnimatePresence>

            {messages.map((msg, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`flex max-w-3xl gap-4 ${
                    msg.role === "user"
                      ? "flex-row-reverse"
                      : ""
                  }`}
                >

                  {/* Avatar */}

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      msg.role === "assistant"
                        ? "bg-gradient-to-r from-blue-600 to-violet-600"
                        : "bg-slate-700"
                    }`}
                  >

                    {msg.role === "assistant" ? (

                      <Bot size={22} className="text-white" />

                    ) : (

                      <User size={20} className="text-white" />

                    )}

                  </div>

                  {/* Message */}

                  <div
                    className={`rounded-3xl px-6 py-5 leading-7 shadow-xl ${
                      msg.role === "assistant"
                        ? "bg-white/5 border border-white/10 text-slate-100"
                        : "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                    }`}
                  >

                    <p className="whitespace-pre-wrap">

                      {msg.text}

                    </p>

                  </div>

                </div>

              </motion.div>

            ))}

          </AnimatePresence>

          {/* Thinking Animation */}

          {loading && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-4"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600">

                <Bot className="text-white" />

              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5">

                <div className="flex gap-2">

                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                    }}
                    className="h-2 w-2 rounded-full bg-blue-400"
                  />

                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      delay: 0.2,
                    }}
                    className="h-2 w-2 rounded-full bg-blue-400"
                  />

                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      delay: 0.4,
                    }}
                    className="h-2 w-2 rounded-full bg-blue-400"
                  />

                </div>

              </div>

            </motion.div>

          )}

          <div ref={bottomRef} />

        </div>  
                {/* INPUT AREA */}

        <div className="border-t border-white/10 bg-slate-950/80 backdrop-blur-xl p-6">

          <div className="flex items-end gap-4">

            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask anything about your database..."
              className="flex-1 resize-none rounded-2xl border border-white/10 bg-slate-900 px-6 py-4 text-white outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 placeholder:text-slate-500"
            />

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={() => sendMessage()}
              disabled={loading}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 shadow-xl transition hover:shadow-blue-500/40 disabled:opacity-50"
            >

              <Send
                size={22}
                className="text-white"
              />

            </motion.button>

          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">

            <span>
              Press <b>Enter</b> to send • <b>Shift + Enter</b> for a new line
            </span>

            <span>
              Powered by AetherDB AI
            </span>

          </div>

        </div>

      </motion.div>

    </div>
  );
}