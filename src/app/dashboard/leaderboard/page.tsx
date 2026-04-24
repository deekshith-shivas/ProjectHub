"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  BarChart3,
  Award,
  Target,
  Star,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

/* ─── Types ─── */
interface LeaderboardEntry {
  id: string;
  name: string;
  usn: string;
  department: string;
  avatar: string;
  projectCount: number;
  score: number;
  totalViews: number;
  totalLikes: number;
  totalBookmarks: number;
  totalComments: number;
  rank: number;
}

interface LeaderboardData {
  leaderboard: LeaderboardEntry[];
  myRank: { rank: number; score: number } | null;
  classAverage: number;
  totalStudents: number;
}

/* ─── Rank Badge ─── */
function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return <span className="text-xl">🥇</span>;
  if (rank === 2) return <span className="text-xl">🥈</span>;
  if (rank === 3) return <span className="text-xl">🥉</span>;
  return (
    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-white/[0.04] text-xs font-bold text-white/30">
      {rank}
    </span>
  );
}

/* ─── Custom Tooltip ─── */
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-lg px-3 py-2 text-xs">
        <p className="text-white/60 font-medium">{label}</p>
        <p className="text-violet-400 font-bold">{payload[0].value} pts</p>
      </div>
    );
  }
  return null;
}

/* ─── Main Page ─── */
export default function LeaderboardPage() {
  const [data, setData] = useState<LeaderboardData | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<"week" | "month" | "semester" | "all">("semester");

  const fetchData = useCallback(async () => {
    try {
      const [lbRes, profRes] = await Promise.all([
        fetch("/api/leaderboard"),
        fetch("/api/profile")
      ]);

      if (lbRes.ok) setData(await lbRes.json());
      if (profRes.ok) setProfile(await profRes.json());
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading || !data) {
    return (
      <div className="page space-y-6">
        <div className="h-8 w-48 rounded-lg bg-white/[0.06] animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card rounded-2xl p-6 animate-pulse space-y-3">
              <div className="h-4 w-24 rounded bg-white/[0.06]" />
              <div className="h-8 w-16 rounded bg-white/[0.06]" />
            </div>
          ))}
        </div>
        <div className="glass-card rounded-2xl p-6 h-96 animate-pulse" />
      </div>
    );
  }

  const chartData = data.leaderboard.slice(0, 10).map((entry) => ({
    name: entry.name.split(" ")[0],
    score: entry.score,
  }));

  const currentStudentId = profile?.id;
  const top3 = data.leaderboard.slice(0, 3);
  const rest = data.leaderboard.slice(3);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Department Leaderboard</h1>
          <p className="text-sm text-slate-600 mt-1">Compete on projects, likes, reviews, and achievements.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "week", label: "This Week" },
            { id: "month", label: "This Month" },
            { id: "semester", label: "This Semester" },
            { id: "all", label: "All Time" },
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => setPeriod(p.id as any)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                period === (p.id as any)
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stat Cards */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-50 border border-amber-200">
              <Trophy className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Your Rank</p>
              <p className="text-2xl font-bold text-slate-900">
                #{data.myRank?.rank || "—"}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500">
            out of {data.totalStudents} students
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-50 border border-violet-200">
              <Star className="w-5 h-5 text-violet-700" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Your Score</p>
              <p className="text-2xl font-bold text-slate-900">
                {data.myRank?.score || 0}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500">engagement points</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200">
              <Target className="w-5 h-5 text-cyan-700" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Class Average</p>
              <p className="text-2xl font-bold text-slate-900">{data.classAverage}</p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500">average score</p>
        </div>
      </motion.div>

      {/* Podium */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <div className="text-sm font-semibold text-slate-900 mb-4">Top 3</div>
        <div className="grid gap-3 md:grid-cols-3">
          {[top3[1], top3[0], top3[2]].filter(Boolean).map((entry, idx) => (
            <div key={entry.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
              <div className="text-2xl">
                {entry.rank === 1 ? "🥇" : entry.rank === 2 ? "🥈" : "🥉"}
              </div>
              <div className="mt-2 mx-auto flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-bold">
                {entry.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="mt-3 font-semibold text-slate-900">{entry.name}</div>
              <div className="mt-1 text-xs text-slate-600">{entry.score} points</div>
              <div className="mt-3 text-xs text-slate-600">
                {entry.projectCount} projects · {entry.totalLikes} likes
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <h2 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-blue-600" />
          Score Comparison (Top 10)
        </h2>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="name"
                tick={{ fill: "#64748B", fontSize: 11 }}
                axisLine={{ stroke: "#E2E8F0" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#64748B", fontSize: 11 }}
                axisLine={{ stroke: "#E2E8F0" }}
                tickLine={false}
              />
              <Tooltip cursor={{ fill: "rgba(37,99,235,0.06)" }} />
              <Bar dataKey="score" radius={[6, 6, 0, 0]} maxBarSize={40}>
                {chartData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index < 3 ? "#2563EB" : "rgba(37,99,235,0.28)"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Rankings Table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
      >
        <div className="p-5 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-600" />
            Full Rankings
          </h2>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-[auto_1fr_auto_auto_auto] sm:grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 px-5 py-3 text-xs font-semibold text-slate-500 border-b border-slate-200">
          <span className="w-12 text-center">Rank</span>
          <span>Student</span>
          <span className="hidden sm:block">Department</span>
          <span className="text-center">Projects</span>
          <span className="text-right">Score</span>
        </div>

        {/* Table Body */}
        <div className="max-h-[480px] overflow-y-auto">
          {data.leaderboard.map((entry, index) => {
            const isCurrentUser = entry.id === currentStudentId;
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                className={`grid grid-cols-[auto_1fr_auto_auto_auto] sm:grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 px-5 py-3.5 items-center border-b border-slate-200 transition-all duration-200 ${
                  isCurrentUser ? "bg-blue-50 border-l-2 border-l-blue-600" : "hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-center w-12">
                  <RankBadge rank={entry.rank} />
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                    {entry.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {entry.name}
                      {isCurrentUser && (
                        <span className="ml-2 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-blue-600 text-white">
                          You
                        </span>
                      )}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">{entry.usn}</p>
                  </div>
                </div>

                <span className="hidden sm:block text-xs text-slate-600">
                  {entry.department}
                </span>

                <span className="text-center text-xs text-slate-600 font-medium">
                  {entry.projectCount}
                </span>

                <span className="text-right text-sm font-bold text-slate-900">
                  {entry.score}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <Card className="border-slate-200 p-5">
        <div className="text-sm font-semibold text-slate-900">Your Stats</div>
        <div className="mt-2 text-sm text-slate-700">
          Rank: <span className="font-semibold">#{data.myRank?.rank || "—"}</span> · Score:{" "}
          <span className="font-semibold">{data.myRank?.score || 0}</span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-slate-100">
          <div className="h-2 rounded-full bg-blue-600" style={{ width: "90%" }} />
        </div>
        <div className="mt-2 text-xs text-slate-500">90% to next rank (placeholder)</div>
      </Card>
    </div>
  );
}
