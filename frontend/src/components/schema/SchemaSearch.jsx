import { motion } from "framer-motion";
import { Search, Filter, Table2 } from "lucide-react";
import { useState } from "react";

import Card from "../ui/Card";
import Button from "../ui/Button";

export default function SchemaSearch() {
  const [search, setSearch] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Card className="overflow-hidden p-6">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          {/* Left */}

          <div>

            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Database Explorer
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Browse Tables
            </h2>

            <p className="mt-2 max-w-xl text-slate-400">
              Search tables instantly, inspect schemas and explore every
              database object from one place.
            </p>

          </div>

          {/* Counter */}

          <div className="flex items-center gap-3 rounded-2xl border border-blue-500/20 bg-blue-500/10 px-5 py-4">

            <div className="rounded-xl bg-blue-500/15 p-3">
              <Table2
                size={22}
                className="text-blue-400"
              />
            </div>

            <div>

              <p className="text-xs uppercase tracking-wider text-slate-400">
                Tables
              </p>

              <h3 className="text-2xl font-bold">
                1
              </h3>

            </div>

          </div>

        </div>

        {/* Search */}

        <div className="mt-8 flex flex-col gap-4 lg:flex-row">

          <div className="relative flex-1">

            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="text"
              placeholder="Search tables..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                h-14
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/[0.04]
                pl-14
                pr-5
                text-white
                outline-none
                transition-all
                duration-300
                placeholder:text-slate-500
                focus:border-blue-500/40
                focus:bg-white/[0.06]
              "
            />

          </div>

          <Button
            variant="secondary"
            className="h-14 px-6"
          >
            <Filter size={18} />

            Filters

          </Button>

        </div>

        {/* Quick Filters */}

        <div className="mt-6 flex flex-wrap gap-3">

          {[
            "All",
            "Users",
            "Orders",
            "Products",
            "Logs",
            "Analytics",
          ].map((item, index) => (

            <motion.button
              key={item}
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className={`
                rounded-full
                border
                px-4
                py-2
                text-sm
                transition-all
                duration-300

                ${
                  index === 0
                    ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-blue-500/30 hover:bg-white/[0.06]"
                }
              `}
            >
              {item}
            </motion.button>

          ))}

        </div>

      </Card>
    </motion.div>
  );
}