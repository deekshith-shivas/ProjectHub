"use client";

import { useEffect, useState, useCallback } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import { motion } from "framer-motion";
import {
  Folder,
  Send,
  Clock,
  CheckCircle2,
  Heart,
  User,
  Plus,
  Search,
  BarChart3,
  Bell,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

interface DashboardData {
  totalProjects: number;
  submitted: number;
  draft: number;
  pendingReview: number;
  approved: number;
  rejected: number;
  recentProjects: any[];
  notifications: any[];
  profileCompletion: number;
  totalLikes: number;
}

export default function DashboardOverview() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);

  const fetchData = useCallback(async () => {
    try {
      const [dashRes, profileRes] = await Promise.all([
        fetch("/api/dashboard"),
        fetch("/api/profile")
      ]);
      
      if (dashRes.ok) setData(await dashRes.json());
      if (profileRes.ok) setProfile(await profileRes.json());
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-8 w-64 bg-slate-200 rounded-lg"></div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-24 bg-slate-200 rounded-2xl"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 h-64 bg-slate-200 rounded-2xl"></div>
          <div className="h-64 bg-slate-200 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Total Projects", value: data?.totalProjects || 0, icon: Folder, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Submitted", value: data?.submitted || 0, icon: Send, color: "text-green-600", bg: "bg-green-50" },
    { label: "In Review", value: data?.pendingReview || 0, icon: Clock, color: "text-amber-500", bg: "bg-amber-50" },
    { label: "Approved", value: data?.approved || 0, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Total Likes", value: data?.totalLikes || 0, icon: Heart, color: "text-pink-600", bg: "bg-pink-50" },
    { label: "Completion", value: `${data?.profileCompletion || 85}%`, icon: User, color: "text-purple-600", bg: "bg-purple-50" },
  ];

  const chartData = [
    { name: "Draft", value: data?.draft || 0, color: "#94A3B8" },
    { name: "Submitted", value: data?.submitted || 0, color: "#22C55E" },
    { name: "In Review", value: data?.pendingReview || 0, color: "#F59E0B" },
    { name: "Approved", value: data?.approved || 0, color: "#10B981" },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* ── Welcome Banner ── */}
      <section>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Welcome back, {profile?.name?.split(" ")[0] || "Student"}! 👋
        </h1>
        <p className="text-slate-500 mt-1 font-medium">
          Here's what's happening with your projects as of {new Date().toLocaleDateString()}.
        </p>
      </section>

      {/* ── Stat Cards Grid (6 items) ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-5 bg-white border border-slate-200 rounded-2xl hover:shadow-lg hover:shadow-slate-200/50 transition-all group"
          >
            <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div className="text-2xl font-black text-slate-900">{stat.value}</div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── Recent Projects (Left) ── */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Recent Projects</h3>
            <Link href="/dashboard/projects" className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {data?.recentProjects?.slice(0, 3).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between group hover:border-blue-200 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                    <Folder className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{project.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${
                        project.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : 
                        project.status === 'Draft' ? 'bg-slate-50 text-slate-500' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {project.status}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <Link href={`/dashboard/projects`} className="p-2 text-slate-300 hover:text-blue-600 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            ))}
            {(!data?.recentProjects || data.recentProjects.length === 0) && (
              <div className="p-12 bg-white border border-slate-200 border-dashed rounded-2xl text-center text-slate-400 font-bold">
                No projects found. Start by creating one!
              </div>
            )}
          </div>
        </div>

        {/* ── Notifications (Right) ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Notifications</h3>
            <Link href="/dashboard/notifications" className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors">
              Mark all read
            </Link>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
            {data?.notifications?.slice(0, 5).map((notif, i) => (
              <div key={notif.id} className="p-4 flex gap-3 hover:bg-slate-50 transition-colors cursor-pointer">
                {!notif.isRead && <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shrink-0"></div>}
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800 leading-tight">{notif.title}</p>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">{notif.message}</p>
                  <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase">{new Date(notif.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                </div>
              </div>
            ))}
            {(!data?.notifications || data.notifications.length === 0) && (
              <div className="p-8 text-center text-slate-400 text-xs font-bold">
                <Bell className="w-8 h-8 mx-auto mb-2 opacity-20" />
                All caught up!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Quick Actions</h3>
        <div className="flex flex-wrap gap-4">
          <Link href="/dashboard/projects" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95">
            <Plus className="w-4 h-4" /> Create Project
          </Link>
          <Link href="/dashboard/feedback" className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all active:scale-95">
            <Search className="w-4 h-4" /> View Reviews
          </Link>
          <Link href="/dashboard/analytics" className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all active:scale-95">
            <BarChart3 className="w-4 h-4" /> Performance Stats
          </Link>
        </div>
      </section>

      {/* ── Distribution Chart ── */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Project Distribution</h3>
        <div className="bg-white border border-slate-200 rounded-3xl p-6 lg:p-8 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" barSize={32} margin={{ left: 20, right: 40 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fontWeight: 700, fill: '#64748B' }}
              />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontWeight: 700 }}
              />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
