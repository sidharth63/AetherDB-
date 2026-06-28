import { Bell, Search, Sparkles } from "lucide-react";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-white/10 bg-[#09090B]/80 px-8 backdrop-blur-xl">

      <div>
        <p className="text-sm text-slate-400">
          Welcome back 👋
        </p>

        <h1 className="text-2xl font-bold tracking-tight">
          AetherDB Workspace
        </h1>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 w-80">

          <Search size={18} className="text-slate-400" />

          <input
            className="w-full bg-transparent text-sm placeholder:text-slate-500 focus:outline-none"
            placeholder="Search databases..."
          />

        </div>

        <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition">

          <Bell size={20} />

        </button>

        <div className="flex items-center gap-3 rounded-xl border border-blue-500/20 bg-gradient-to-r from-blue-600/20 to-violet-600/20 px-4 py-2">

          <Sparkles size={18} />

          <div>
            <p className="text-xs text-slate-400">
              Workspace
            </p>

            <p className="font-semibold">
              Premium
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}