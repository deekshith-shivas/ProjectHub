"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FolderKanban,
  CheckCircle2,
  Eye,
  Heart,
  TrendingUp,
  Trophy,
  Code2,
  Calendar,
  BarChart3,
} from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { EmptyState } from "@/components/dashboard/empty-state";

/* ─── Types ─── */
interface AnalyticsData {
  totalProjects: number;
  approvedRate: number;
  totalViews: number;
  totalLikes: number;
  statusDistribution: Record<string, number>;
  techStackPopularity: { name: string; count: number }[];
  monthlyActivity: { month: string; count: number }[];
  topViewedProjects: { title: string; views: number }[];
}

/* ─── Status Colors ─── */
const statusColors: Record<string, { label: string; bar: string; bg: string }> = {
  draft: { label: "Draft", bar: "bg-slate-500", bg: "bg-slate-500/15" },
  submitted: { label: "Submitted", bar: "bg-blue-500", bg: "bg-blue-500/15" },
  under_review: { label: "Under Review", bar: "bg-amber-500", bg: "bg-amber-500/15" },
  approved: { label: "Approved", bar: "bg-emerald-500", bg: "bg-emerald-500/15" },
  rejected: { label: "Rejected", bar: "bg-red-500", bg: "bg-red-500/15" },
};

/* ─── Animated Bar Component ─── */
function AnimatedBar({
  value,
  max,
  color,
  inView,
  delay = 0,
}: {
  value: number;
  max: number;
  color: string;
  inView: boolean;
  delay?: number;
}) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="h-3 rounded-full bg-white/[0.04] overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${pct}%` } : { width: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay }}
        className={`h-full rounded-full ${color}`}
      />
    </div>
  );
}

/* ─── Section Wrapper ─── */
function AnalyticSection({
  title,
  icon: Icon,
  children,
  delay = 0,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="glass-card rounded-2xl p-5 relative overflow-hidden"
    >
      <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-violet-500/[0.04] blur-3xl pointer-events-none" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10">
            <Icon className="w-4 h-4 text-violet-400/60" />
          </div>
          <h3 className="text-sm font-semibold text-white/70">{title}</h3>
        </div>
        {children}
      </div>
    </motion.div>
  );
}

/* ─── Skeleton ─── */
function AnalyticsSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card rounded-2xl p-5 h-32" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <div key={i} className="glass-card rounded-2xl p-5 h-64" />
        ))}
      </div>
    </div>
  );
}

/* ─── Main Analytics Page ─── */
export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const res = await fetch("/api/analytics");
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
    fetchAnalytics();
  }, []);

  if (loading) return <AnalyticsSkeleton />;

  if (!data) {
    return (
      <EmptyState
        icon={BarChart3}
        title="No analytics data"
        description="Create some projects first to see your analytics dashboard."
      />
    );
  }

  const totalStatusCount = Object.values(data.statusDistribution).reduce((s, c) => s + c, 0);
  const maxTechCount = data.techStackPopularity.length > 0 ? data.techStackPopularity[0].count : 0;
  const maxMonthlyCount = data.monthlyActivity.length > 0
    ? Math.max(...data.monthlyActivity.map((m) => m.count))
    : 0;
  const maxViewCount = data.topViewedProjects.length > 0
    ? Math.max(...data.topViewedProjects.map((p) => p.views))
    : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-sm text-white/40 mt-1">Insights into your project performance and activity.</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Projects"
          value={data.totalProjects}
          icon={FolderKanban}
          color={{ from: "from-violet-500", to: "to-purple-500", shadow: "shadow-violet-500/20" }}
        />
        <StatsCard
          title="Approved Rate"
          value={data.approvedRate}
          icon={CheckCircle2}
          suffix="%"
          color={{ from: "from-emerald-500", to: "to-teal-500", shadow: "shadow-emerald-500/20" }}
        />
        <StatsCard
          title="Total Views"
          value={data.totalViews}
          icon={Eye}
          color={{ from: "from-cyan-500", to: "to-blue-500", shadow: "shadow-cyan-500/20" }}
        />
        <StatsCard
          title="Total Likes"
          value={data.totalLikes}
          icon={Heart}
          color={{ from: "from-pink-500", to: "to-rose-500", shadow: "shadow-pink-500/20" }}
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Status Distribution */}
        <AnalyticSection title="Status Distribution" icon={BarChart3} delay={0.1}>
          <div className="space-y-3">
            {Object.entries(data.statusDistribution).length > 0 ? (
              Object.entries(data.statusDistribution)
                .sort(([a], [b]) => b.localeCompare(a))
                .map(([status, count], i) => {
                  const cfg = statusColors[status] || statusColors.draft;
                  return (
                    <div key={status}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-medium text-white/50">{cfg.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white/60">{count}</span>
                          <span className="text-[10px] text-white/25">
                            {totalStatusCount > 0 ? Math.round((count / totalStatusCount) * 100) : 0}%
                          </span>
                        </div>
                      </div>
                      <StatusBar key={status + i} count={count} total={totalStatusCount} color={cfg.bar} delay={0.1 + i * 0.1} />
                    </div>
                  );
                })
            ) : (
              <p className="text-xs text-white/20 italic py-4 text-center">No projects yet</p>
            )}
          </div>
        </AnalyticSection>

        {/* Tech Stack Popularity */}
        <AnalyticSection title="Tech Stack Popularity" icon={Code2} delay={0.15}>
          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {data.techStackPopularity.length > 0 ? (
              data.techStackPopularity.slice(0, 10).map((tech, i) => (
                <TechBar key={tech.name} name={tech.name} count={tech.count} max={maxTechCount} delay={0.15 + i * 0.06} />
              ))
            ) : (
              <p className="text-xs text-white/20 italic py-4 text-center">No tech data yet</p>
            )}
          </div>
        </AnalyticSection>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Monthly Activity */}
        <AnalyticSection title="Monthly Activity" icon={Calendar} delay={0.2}>
          {data.monthlyActivity.length > 0 ? (
            <div className="flex items-end gap-2 h-40">
              {data.monthlyActivity.map((month, i) => {
                const pct = maxMonthlyCount > 0 ? (month.count / maxMonthlyCount) * 100 : 0;
                return (
                  <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-[10px] font-semibold text-white/50">{month.count}</span>
                    <div className="w-full h-28 rounded-lg bg-white/[0.03] overflow-hidden flex items-end">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${pct}%` }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 + i * 0.08 }}
                        className="w-full rounded-lg bg-gradient-to-t from-violet-500/60 to-cyan-500/60"
                      />
                    </div>
                    <span className="text-[9px] text-white/20 truncate w-full text-center">{month.month}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-white/20 italic py-4 text-center">No activity data</p>
          )}
        </AnalyticSection>

        {/* Top Viewed Projects */}
        <AnalyticSection title="Top Viewed Projects" icon={Trophy} delay={0.25}>
          <div className="space-y-2.5">
            {data.topViewedProjects.length > 0 ? (
              data.topViewedProjects.map((project, i) => {
                const pct = maxViewCount > 0 ? (project.views / maxViewCount) * 100 : 0;
                return (
                  <TopProject key={i} rank={i + 1} title={project.title} views={project.views} pct={pct} delay={0.3 + i * 0.08} />
                );
              })
            ) : (
              <p className="text-xs text-white/20 italic py-4 text-center">No views data</p>
            )}
          </div>
        </AnalyticSection>
      </div>
    </div>
  );
}

/* ─── Status Bar (animated) ─── */
function StatusBar({ count, total, color, delay }: { count: number; total: number; color: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const pct = total > 0 ? (count / total) * 100 : 0;

  return (
    <div ref={ref} className="h-2.5 rounded-full bg-white/[0.04] overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${pct}%` } : { width: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay }}
        className={`h-full rounded-full ${color}`}
      />
    </div>
  );
}

/* ─── Tech Bar (animated) ─── */
function TechBar({ name, count, max, delay }: { name: string; count: number; max: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const pct = max > 0 ? (count / max) * 100 : 0;
  const displayName = name.charAt(0).toUpperCase() + name.slice(1);

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-white/45 truncate max-w-[60%]">{displayName}</span>
        <span className="text-[11px] font-semibold text-white/50">{count}</span>
      </div>
      <div className="h-2 rounded-full bg-white/[0.04] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay }}
          className="h-full rounded-full bg-gradient-to-r from-violet-500/60 to-cyan-500/60"
        />
      </div>
    </div>
  );
}

/* ─── Top Project (animated) ─── */
function TopProject({ rank, title, views, pct, delay }: { rank: number; title: string; views: number; pct: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  const rankColors = [
    "text-amber-400 bg-amber-500/10 border-amber-500/20",
    "text-slate-300 bg-slate-500/10 border-slate-500/20",
    "text-orange-400 bg-orange-500/10 border-orange-500/20",
    "text-white/30 bg-white/[0.04] border-white/[0.06]",
    "text-white/30 bg-white/[0.04] border-white/[0.06]",
  ];

  return (
    <div ref={ref} className="flex items-center gap-3">
      <div className={`flex items-center justify-center w-6 h-6 rounded-md text-[10px] font-bold border shrink-0 ${rankColors[rank - 1] || rankColors[4]}`}>
        {rank}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-white/55 truncate mb-1">{title}</p>
        <div className="h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: `${pct}%` } : { width: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-500/60 to-teal-500/60"
          />
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <Eye className="w-3 h-3 text-white/20" />
        <span className="text-[11px] font-semibold text-white/45">{views}</span>
      </div>
    </div>
  );
}
