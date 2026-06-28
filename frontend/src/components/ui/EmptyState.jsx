import { Database } from "lucide-react";

export default function EmptyState({
  title,
  description,
}) {
  return (
    <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-14 text-center">

      <Database
        size={50}
        className="mx-auto mb-5 text-slate-500"
      />

      <h3 className="text-2xl font-semibold">

        {title}

      </h3>

      <p className="mt-3 text-slate-400">

        {description}

      </p>

    </div>
  );
}