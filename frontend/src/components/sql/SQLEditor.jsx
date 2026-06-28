import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileCode2,
  Copy,
  Trash2,
} from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";

const defaultQuery = `SELECT *
FROM users
LIMIT 100;`;

export default function SQLEditor() {
  const [query, setQuery] = useState(defaultQuery);

  const copyQuery = async () => {
    await navigator.clipboard.writeText(query);
  };

  const clearQuery = () => {
    setQuery("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="overflow-hidden">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-emerald-500/10 p-3">

              <FileCode2
                size={22}
                className="text-emerald-400"
              />

            </div>

            <div>

              <h2 className="font-semibold text-lg">
                SQL Editor
              </h2>

              <p className="text-sm text-slate-400">
                Write SQL queries safely
              </p>

            </div>

          </div>

          <div className="flex gap-3">

            <Button
              variant="secondary"
              onClick={copyQuery}
            >
              <Copy size={16} />
              Copy
            </Button>

            <Button
              variant="danger"
              onClick={clearQuery}
            >
              <Trash2 size={16} />
              Clear
            </Button>

          </div>

        </div>

        {/* Editor */}

        <div className="relative">

          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            spellCheck={false}
            className="
              h-[420px]
              w-full
              resize-none
              bg-[#0b1120]
              p-8
              font-mono
              text-[15px]
              leading-8
              text-emerald-300
              outline-none
              placeholder:text-slate-500
            "
            placeholder="Write your SQL query..."
          />

        </div>

      </Card>
    </motion.div>
  );
}