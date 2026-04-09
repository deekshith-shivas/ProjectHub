"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FolderKanban,
  Eye,
  Heart,
  Users,
  TrendingUp,
  Clock,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Info,
  AlertTriangle,
  XCircle,
  Send,
} from "lucide-react";
import Link from "next/link";
import { StatsCard } from "@/components/dashboard/stats-card";
import { EmptyState } from "@/components/dashboard/empty-state";

/* ─── Types ─── */
interface DashboardData {
  totalProjects: number;
  submitted: number;
  pending: number;
  approved: number;
  rejected: number;
  underReview: number;
  teamCount: number;
  profileCompletion: number;
  recentProjects: Array<{
    id: string;
    title: string;
    description: string;
    status: string;
    techStack: string;
    createdAt: string;
  }>;
  smartInsights: string[];
}

/* ─── Status colors ─── */
const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  draft: { label: "Draft", color: "text-slate-300", bg: "bg-slate-500/10 border-slate-500/20" },
  submitted: { label: "Submitted", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  under_review: { label: "Under Review", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  approved: { label: "Approved", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  rejected: { label: "Rejected", color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
};

/* ─── Insight Icon Mapping ─── */
function getInsightConfig(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("approved")) return { icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/[0.06] border-emerald-500/10" };
  if (lower.includes("rejected") || lower.includes("revising")) return { icon: XCircle, color: "text-red-400", bg: "bg-red-500/[0.06] border-red-500/10" };
  if (lower.includes("pending") || lower.includes("need attention") || lower.includes("reminder")) return { icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-500/[0.06] border-amber-500/10" };
  if (lower.includes("submitted") || lower.includes("awaiting")) return { icon: Send, color: "text-blue-400", bg: "bg-blue-500/[0.06] border-blue-500/10" };
  return { icon: Info, color: "text-violet-400", bg: "bg-violet-500/[0.06] border-violet-500/10" };
}

/* ─── Skeleton ─── */
function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-48 rounded-lg bg-white/[0.06]" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card rounded-2xl p-5 h-32" />
        ))}
      </div>
      <div className="glass-card rounded-2xl p-5 h-40" />
    </div>
  );
}

/* ─── Main Dashboard Page ─── */
export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const res = await fetch("/api/dashboard");
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch {
        // Silently fail
      } finally {
        setLoading(false);
      }
    }
    fetchDashboard();
  }, []);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-white/40 mt-1">
          Welcome back! Here&apos;s an overview of your academic projects.
        </p>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Projects"
          value={data?.totalProjects ?? 0}
          icon={FolderKanban}
          change={data?.totalProjects ? 12.5 : undefined}
          color={{
            from: "from-violet-500",
            to: "to-purple-500",
            shadow: "shadow-violet-500/20",
          }}
        />
        <StatsCard
          title="Approved"
          value={data?.approved ?? 0}
          icon={CheckCircle2}
          change={data?.approved ? 8.3 : undefined}
          color={{
            from: "from-emerald-500",
            to: "to-teal-500",
            shadow: "shadow-emerald-500/20",
          }}
        />
        <StatsCard
          title="Pending"
          value={data?.pending ?? 0}
          icon={AlertTriangle}
          color={{
            from: "from-amber-500",
            to: "to-orange-500",
            shadow: "shadow-amber-500/20",
          }}
        />
        <StatsCard
          title="Profile Score"
          value={data?.profileCompletion ?? 0}
          icon={TrendingUp}
          suffix="%"
          color={{
            from: "from-cyan-500",
            to: "to-blue-500",
            shadow: "shadow-cyan-500/20",
          }}
        />
      </div>

      {/* Smart Insights */}
      {data?.smartInsights && data.smartInsights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-2"
        >
          <h2 className="text-sm font-semibold text-white/60 flex items-center gap-2">
            <Info className="w-4 h-4" />
            Smart Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {data.smartInsights.map((insight, index) => {
              const config = getInsightConfig(insight);
              const InsightIcon = config.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                  className={`flex items-start gap-3 px-4 py-3 rounded-xl border ${config.bg}`}
                >
                  <InsightIcon className={`w-4 h-4 mt-0.5 shrink-0 ${config.color}`} />
                  <p className="text-xs text-white/50 leading-relaxed">{insight}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Recent Projects section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="glass-card rounded-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
          <h2 className="text-sm font-semibold text-white/80">Recent Projects</h2>
          <Link
            href="/dashboard/projects"
            className="text-xs text-violet-400/70 hover:text-violet-300 transition-colors flex items-center gap-1"
          >
            View all
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        {data?.recentProjects && data.recentProjects.length > 0 ? (
          <div className="divide-y divide-white/[0.04]">
            {data.recentProjects.map((project, index) => {
              const status = statusConfig[project.status] ?? statusConfig.draft;
              const techStack = (() => {
                try { return JSON.parse(project.techStack); } catch { return []; }
              })();
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10 shrink-0">
                      <FolderKanban className="w-4 h-4 text-violet-400/60" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white/70 truncate">
                        {project.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        {techStack.length > 0 && (
                          <span className="text-[11px] text-white/20 truncate">
                            {techStack.slice(0, 3).join(" · ")}
                            {techStack.length > 3 && ` +${techStack.length - 3}`}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-3">
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${status.bg} ${status.color}`}
                    >
                      {status.label}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] text-white/20">
                      <Clock className="w-3 h-3" />
                      <span className="hidden sm:inline">
                        {new Date(project.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={FolderKanban}
            title="No projects yet"
            description="Start building your academic portfolio by creating your first project."
            actionLabel="Create Project"
            actionHref="/dashboard/projects"
          />
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <Link href="/dashboard/projects">
          <div className="glass-card rounded-xl p-4 flex items-center gap-3 group cursor-pointer">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/10 group-hover:bg-violet-500/15 transition-colors">
              <FolderKanban className="w-5 h-5 text-violet-400/60 group-hover:text-violet-400 transition-colors" />
            </div>
            <div>
              <p className="text-sm font-medium text-white/70 group-hover:text-white/90 transition-colors">
                My Projects
              </p>
              <p className="text-[11px] text-white/25">
                {data?.totalProjects ?? 0} project{(data?.totalProjects ?? 0) !== 1 ? "s" : ""} total
              </p>
            </div>
          </div>
        </Link>

        <Link href="/dashboard/explore">
          <div className="glass-card rounded-xl p-4 flex items-center gap-3 group cursor-pointer">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 group-hover:bg-cyan-500/15 transition-colors">
              <Users className="w-5 h-5 text-cyan-400/60 group-hover:text-cyan-400 transition-colors" />
            </div>
            <div>
              <p className="text-sm font-medium text-white/70 group-hover:text-white/90 transition-colors">
                Explore
              </p>
              <p className="text-[11px] text-white/25">
                Discover projects from peers
              </p>
            </div>
          </div>
        </Link>

        <Link href="/dashboard/profile">
          <div className="glass-card rounded-xl p-4 flex items-center gap-3 group cursor-pointer">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/10 group-hover:bg-emerald-500/15 transition-colors">
              <TrendingUp className="w-5 h-5 text-emerald-400/60 group-hover:text-emerald-400 transition-colors" />
            </div>
            <div>
              <p className="text-sm font-medium text-white/70 group-hover:text-white/90 transition-colors">
                Complete Profile
              </p>
              <p className="text-[11px] text-white/25">
                {data?.profileCompletion ?? 0}% complete
              </p>
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
