import { motion } from "framer-motion";
import { Upload as UploadIcon } from "lucide-react";

import UploadDropzone from "../components/upload/UploadDropzone";
import DatabaseCard from "../components/upload/DatabaseCard";

export default function Upload() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}

      <section>

        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">

          <UploadIcon size={16} />

          Database Import

        </span>

        <h1 className="mt-6 text-5xl font-bold tracking-tight">

          Upload your database

        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-400">

          Import SQLite databases into AetherDB to explore schemas,
          execute SQL queries and unlock AI-powered insights.

        </p>

      </section>

      {/* Dropzone */}

      <UploadDropzone />

      {/* Imported Databases */}

      <section className="space-y-6">

        <h2 className="text-2xl font-semibold">

          Imported Databases

        </h2>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          <DatabaseCard />

        </div>

      </section>

    </motion.div>
  );
}