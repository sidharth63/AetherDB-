import { motion } from "framer-motion";
import {
  Database,
  Download,
} from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";

const columns = [
  "ID",
  "Username",
  "Email",
  "Country",
  "Status",
];

const rows = [
  {
    id: 1,
    username: "john_doe",
    email: "john@example.com",
    country: "USA",
    status: "Active",
  },
  {
    id: 2,
    username: "emma",
    email: "emma@example.com",
    country: "UK",
    status: "Active",
  },
  {
    id: 3,
    username: "sidhu",
    email: "sidhu@example.com",
    country: "India",
    status: "Premium",
  },
  {
    id: 4,
    username: "alex",
    email: "alex@example.com",
    country: "Canada",
    status: "Inactive",
  },
  {
    id: 5,
    username: "olivia",
    email: "olivia@example.com",
    country: "Australia",
    status: "Active",
  },
];

export default function ResultTable() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 18,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
    >
      <Card className="overflow-hidden">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-blue-500/10 p-3">

              <Database
                size={22}
                className="text-blue-400"
              />

            </div>

            <div>

              <h2 className="text-lg font-semibold">
                Query Results
              </h2>

              <p className="text-sm text-slate-400">
                Showing {rows.length} rows
              </p>

            </div>

          </div>

          <Button variant="secondary">

            <Download size={18} />

            Export CSV

          </Button>

        </div>

        {/* Table */}

        <div className="overflow-x-auto">

          <table className="min-w-full">

            <thead className="sticky top-0 bg-slate-900/90 backdrop-blur-xl">

              <tr>

                {columns.map((column) => (

                  <th
                    key={column}
                    className="border-b border-white/10 px-6 py-4 text-left text-xs font-semibold uppercase tracking-widest text-slate-400"
                  >
                    {column}
                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {rows.map((row, index) => (

                <motion.tr
                  key={row.id}
                  initial={{
                    opacity: 0,
                    y: 8,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: index * 0.05,
                  }}
                  className="border-b border-white/5 transition hover:bg-white/[0.04]"
                >

                  <td className="px-6 py-5 font-medium">
                    {row.id}
                  </td>

                  <td className="px-6 py-5">
                    {row.username}
                  </td>

                  <td className="px-6 py-5 text-slate-300">
                    {row.email}
                  </td>

                  <td className="px-6 py-5">
                    {row.country}
                  </td>

                  <td className="px-6 py-5">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        row.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                          : row.status === "Premium"
                          ? "bg-blue-500/10 text-blue-300 border border-blue-500/20"
                          : "bg-red-500/10 text-red-300 border border-red-500/20"
                      }`}
                    >
                      {row.status}
                    </span>

                  </td>

                </motion.tr>

              ))}

            </tbody>

          </table>

        </div>

      </Card>
    </motion.div>
  );
}