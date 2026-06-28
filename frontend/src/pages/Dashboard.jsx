import {
  Database,
  Upload,
  Bot,
  Terminal,
  BarChart3,
  Table2,
} from "lucide-react";

import HeroBanner from "../components/dashboard/HeroBanner";
import RecentDatabases from "../components/dashboard/RecentDatabases";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import AICopilot from "../components/dashboard/AICopilot";

import StatCard from "../components/ui/StatCard";
import SectionTitle from "../components/ui/SectionTitle";

const stats = [
  { title: "Databases", value: "0", icon: Database },
  { title: "Queries", value: "0", icon: Terminal },
  { title: "AI Chats", value: "0", icon: Bot },
  { title: "Insights", value: "0", icon: BarChart3 },
];

const actions = [
  { title: "Upload Database", icon: Upload },
  { title: "Schema Explorer", icon: Table2 },
  { title: "SQL Playground", icon: Terminal },
  { title: "AI Assistant", icon: Bot },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <HeroBanner />

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
          />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <RecentDatabases />
        <ActivityFeed />
      </section>

      <AICopilot />

      <section>
        <SectionTitle>Quick Actions</SectionTitle>

        <div className="grid gap-6 md:grid-cols-2">
          {actions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.03] p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-blue-600/20 p-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600/30">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-semibold">{item.title}</h3>

                <p className="mt-2 text-slate-400 leading-relaxed">
                  Continue to {item.title.toLowerCase()} and build your AI
                  powered database workspace.
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}