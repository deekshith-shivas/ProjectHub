"use client";

import { motion } from "framer-motion";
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

const stats = [
  { label: "Academic Projects", value: "500+", color: "text-blue-600" },
  { label: "Active Students", value: "200+", color: "text-cyan-600" },
  { label: "Expert Faculty", value: "50+", color: "text-blue-500" },
  { label: "User Satisfaction", value: "98%", color: "text-emerald-500" }
];

const chartData = [
  { name: "Mon", projects: 12 },
  { name: "Tue", projects: 18 },
  { name: "Wed", projects: 15 },
  { name: "Thu", projects: 25 },
  { name: "Fri", projects: 22 },
  { name: "Sat", projects: 30 },
  { name: "Sun", projects: 28 }
];

export function StatsAnalytics() {
  return (
    <section id="stats" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Real-time Metrics for <br />
            <span className="text-blue-600">Institutional Growth</span>
          </motion.h2>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm text-center group transition-all duration-300 hover:shadow-xl hover:border-blue-100"
            >
              <h3 className={`text-4xl md:text-5xl font-black ${stat.color} mb-2 tracking-tighter`}>
                {stat.value}
              </h3>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Chart Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Active Submissions Pipeline</h3>
              <p className="text-sm font-medium text-slate-500 mt-1">Institutional project activity over the last 7 days.</p>
            </div>
            <div className="flex items-center gap-3">
               <span className="w-3 h-3 rounded-full bg-blue-600" />
               <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Project Submissions</span>
            </div>
          </div>

          <div className="h-64 sm:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#94A3B8", fontSize: 12, fontWeight: 700 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#94A3B8", fontSize: 12, fontWeight: 700 }}
                />
                <Tooltip 
                  cursor={{ fill: "#F8FAFC" }}
                  contentStyle={{ 
                    borderRadius: "16px", 
                    border: "1px solid #E2E8F0", 
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
                    fontWeight: 700
                  }}
                />
                <Bar dataKey="projects" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === 5 ? "#2563EB" : "#DBEAFE"} 
                      className="transition-all duration-300 hover:fill-blue-600"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
