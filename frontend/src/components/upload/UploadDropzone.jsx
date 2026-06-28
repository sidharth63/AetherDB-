import { useState } from "react";
import { motion } from "framer-motion";
import {
  UploadCloud,
  Database,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";

import Card from "../ui/Card";
import Button from "../ui/Button";
import databaseService from "../../services/databaseService";

export default function UploadDropzone() {
  const [loading, setLoading] = useState(false);

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    acceptedFiles,
  } = useDropzone({
    multiple: false,
    accept: {
      "application/octet-stream": [
        ".db",
        ".sqlite",
        ".sqlite3",
      ],
    },
  });

  const uploadedFile = acceptedFiles[0];

  async function handleUpload() {
    if (!uploadedFile) {
      toast.error("Select a database first.");
      return;
    }

    try {
      setLoading(true);

      const { data } =
        await databaseService.uploadDatabase(uploadedFile);

      toast.success("Database uploaded successfully!");

      console.log(data);

    } catch (err) {
      console.error(err);

      toast.error(
        err?.response?.data?.detail ||
          "Upload failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="relative overflow-hidden p-8">

      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative">

        <div
          {...getRootProps()}
          className={`cursor-pointer rounded-3xl border-2 border-dashed p-14 transition-all duration-300 ${
            isDragActive
              ? "border-blue-500 bg-blue-500/10"
              : "border-white/10 bg-white/[0.03] hover:border-blue-500/40 hover:bg-white/[0.05]"
          }`}
        >
          <input {...getInputProps()} />

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-500/10"
          >
            <UploadCloud
              size={42}
              className="text-blue-400"
            />
          </motion.div>

          <h2 className="mt-8 text-center text-3xl font-bold">
            {isDragActive
              ? "Drop your database here"
              : "Drag & Drop your SQLite database"}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
            Import your SQLite database to explore schemas,
            execute SQL queries and unlock AI-powered insights.
          </p>

          <div className="mt-8 flex justify-center">
            <Button>
              Browse Files
            </Button>
          </div>

        </div>

        {uploadedFile && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="mt-8 rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-6"
          >
            <div className="flex items-center justify-between">

              <div className="flex items-center gap-4">

                <div className="rounded-2xl bg-emerald-500/10 p-4">

                  <Database
                    size={28}
                    className="text-emerald-400"
                  />

                </div>

                <div>

                  <h3 className="font-semibold">
                    {uploadedFile.name}
                  </h3>

                  <p className="text-sm text-slate-400 mt-1">
                    {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>

                </div>

              </div>

              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  handleUpload();
                }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    Uploading...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    Upload Database
                  </>
                )}
              </Button>

            </div>

          </motion.div>
        )}

      </div>

    </Card>
  );
}