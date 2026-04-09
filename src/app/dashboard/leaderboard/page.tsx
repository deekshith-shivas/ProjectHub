"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  TrendingUp,
  BarChart3,
  Loader2,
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
  const [loading, setLoading] = useState(true);

  const fetchLeaderboard = useCallback(async () => {
    try {
      const res = await fetch("/api/leaderboard");
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  if (loading || !data) {
    return (
      <div className="space-y-6">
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

  const currentStudentId = data.leaderboard[0]?.id;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white">Leaderboard</h1>
        <p className="text-sm text-white/40 mt-1">
          See how you rank among your batchmates
        </p>
      </motion.div>

      {/* Stat Cards */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20">
              <Trophy className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-white/30">Your Rank</p>
              <p className="text-2xl font-bold text-white">
                #{data.myRank?.rank || "—"}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-white/20">
            out of {data.totalStudents} students
          </p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20">
              <Star className="w-5 h-5 text-violet-400" />
            </div>
            <div>
              <p className="text-xs text-white/30">Your Score</p>
              <p className="text-2xl font-bold text-white">
                {data.myRank?.score || 0}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-white/20">total engagement points</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
              <Target className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-xs text-white/30">Class Average</p>
              <p className="text-2xl font-bold text-white">{data.classAverage}</p>
            </div>
          </div>
          <p className="text-[10px] text-white/20">average engagement score</p>
        </div>
      </motion.div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="glass-card rounded-2xl p-6"
      >
        <h2 className="text-sm font-semibold text-white/60 mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-violet-400" />
          Score Comparison (Top 10)
        </h2>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
                axisLine={{ stroke: "rgba(255,255,255,0.06)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
                axisLine={{ stroke: "rgba(255,255,255,0.06)" }}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(139,92,246,0.05)" }} />
              <Bar dataKey="score" radius={[6, 6, 0, 0]} maxBarSize={40}>
                {chartData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index < 3 ? "#8b5cf6" : "rgba(139,92,246,0.3)"}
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
        className="glass-card rounded-2xl overflow-hidden"
      >
        <div className="p-5 border-b border-white/[0.06]">
          <h2 className="text-sm font-semibold text-white/60 flex items-center gap-2">
            <Award className="w-4 h-4 text-violet-400" />
            Full Rankings
          </h2>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-[auto_1fr_auto_auto_auto] sm:grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 px-5 py-3 text-xs font-medium text-white/25 border-b border-white/[0.04]">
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
                className={`grid grid-cols-[auto_1fr_auto_auto_auto] sm:grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 px-5 py-3.5 items-center border-b border-white/[0.03] transition-all duration-200 ${
                  isCurrentUser
                    ? "bg-violet-500/[0.06] border-l-2 border-l-violet-500"
                    : "hover:bg-white/[0.02]"
                }`}
              >
                <div className="flex items-center justify-center w-12">
                  <RankBadge rank={entry.rank} />
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/40 to-cyan-500/40 border border-white/[0.08] flex items-center justify-center text-[10px] font-bold text-white/70 shrink-0">
                    {entry.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white/80 truncate">
                      {entry.name}
                      {isCurrentUser && (
                        <span className="ml-2 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300">
                          You
                        </span>
                      )}
                    </p>
                    <p className="text-[10px] text-white/25 truncate">{entry.usn}</p>
                  </div>
                </div>

                <span className="hidden sm:block text-xs text-white/30">
                  {entry.department}
                </span>

                <span className="text-center text-xs text-white/40 font-medium">
                  {entry.projectCount}
                </span>

                <span className="text-right text-sm font-bold text-white/70">
                  {entry.score}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
