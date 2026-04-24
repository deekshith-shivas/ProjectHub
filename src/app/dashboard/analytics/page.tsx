"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from "recharts";
import { 
  TrendingUp, 
  Eye, 
  Heart, 
  Bookmark, 
  Zap, 
  BarChart3,
  Calendar,
  CloudLightning,
  ChevronDown
} from "lucide-react";

const COLORS = ['#2563EB', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'];

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);

  // Mock Data
  const submissionTrend = [
    { name: 'Jan', count: 2 },
    { name: 'Feb', count: 5 },
    { name: 'Mar', count: 3 },
    { name: 'Apr', count: 8 },
    { name: 'May', count: 4 },
    { name: 'Jun', count: 12 },
  ];

  const engagementData = [
    { name: 'Views', value: 840 },
    { name: 'Likes', value: 320 },
    { name: 'Bookmarks', value: 150 },
    { name: 'Comments', value: 95 },
  ];

  const techStack = [
    { name: 'React/Next.js', value: 85, color: 'bg-blue-600' },
    { name: 'Tailwind CSS', value: 92, color: 'bg-sky-500' },
    { name: 'TypeScript', value: 64, color: 'bg-indigo-500' },
    { name: 'Prisma/SQL', value: 45, color: 'bg-emerald-500' },
  ];

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-8 w-64 bg-slate-200 rounded-lg"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-slate-200 rounded-2xl"></div>)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 h-80 bg-slate-200 rounded-2xl"></div>
          <div className="h-80 bg-slate-200 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* ── Header ── */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Portfolio Intelligence</h1>
          <p className="text-slate-500 mt-1 font-medium">Deep-dive into your project performance and reach.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
          <Calendar className="w-4 h-4" /> Last 6 Months <ChevronDown className="w-4 h-4" />
        </button>
      </section>

      {/* ── Key Metrics ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Global Reach", value: "1,240", icon: Eye, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Total Impact", value: "482", icon: Heart, color: "text-red-500", bg: "bg-red-50" },
          { label: "Save Velocity", value: "150", icon: Bookmark, color: "text-amber-500", bg: "bg-amber-50" },
          { label: "Project Pulse", value: "92%", icon: Zap, color: "text-emerald-600", bg: "bg-emerald-50" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-lg hover:shadow-slate-200/50 transition-all group"
          >
            <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div className="text-2xl font-black text-slate-900">{stat.value}</div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* ── Charts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
               <TrendingUp className="w-5 h-5 text-blue-600" /> Submission Growth
             </h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={submissionTrend}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 600 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontWeight: 700 }}
                />
                <Area type="monotone" dataKey="count" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
               <CloudLightning className="w-5 h-5 text-amber-500" /> Engagement
             </h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={engagementData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {engagementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontWeight: 700 }}
                />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── Technology Distribution ── */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8">
        <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-indigo-600" /> Stack Intelligence
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techStack.map((tech, i) => (
            <div key={tech.name} className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{tech.name}</span>
                <span className="text-xl font-black text-slate-900">{tech.value}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${tech.value}%` }}
                  transition={{ delay: i * 0.1, duration: 1 }}
                  className={`h-full ${tech.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
