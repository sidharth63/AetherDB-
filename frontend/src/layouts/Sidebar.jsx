import {
  LayoutDashboard,
  Database,
  Table2,
  Terminal,
  Bot,
  Settings,
  Sparkles,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const menus = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    name: "Upload",
    icon: Database,
    path: "/upload",
  },
  {
    name: "Schema",
    icon: Table2,
    path: "/schema",
  },
  {
    name: "SQL Playground",
    icon: Terminal,
    path: "/sql",
  },
  {
    name: "AI Chat",
    icon: Bot,
    path: "/chat",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-72 border-r border-white/10 bg-[#0B1220] flex flex-col">
      {/* Logo */}

      <div className="px-7 py-8 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg">
            <Sparkles size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight">
              AetherDB
            </h1>

            <p className="text-xs text-slate-400">
              AI Database Workspace
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}

      <nav className="flex-1 p-5 space-y-2">
        {menus.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={20} />

              <span className="font-medium">
                {item.name}
              </span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}

      <div className="px-5 pb-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-red-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut size={20} />

          <span className="font-medium">
            Logout
          </span>
        </button>
      </div>

      {/* Bottom Card */}

      <div className="p-5">
        <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-violet-600/20 p-5">
          <p className="text-sm text-slate-300">
            Ready to explore your databases with AI?
          </p>

          <button className="mt-4 w-full rounded-xl bg-blue-600 py-3 font-semibold transition hover:bg-blue-500">
            New Workspace
          </button>
        </div>
      </div>
    </aside>
  );
}