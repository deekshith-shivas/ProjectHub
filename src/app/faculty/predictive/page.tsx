"use client";

import { motion } from "framer-motion";

export default function PredictiveInsightsPage() {
  const predictions = [
    { label: "Placement Readiness", value: "92%", trend: "+5%", color: "#10b981" },
    { label: "Completion Rate", value: "78%", trend: "-2%", color: "#f59e0b" },
    { label: "Research Potential", value: "64%", trend: "+12%", color: "#8b5cf6" },
    { label: "Avg. Innovation", value: "85/100", trend: "+8%", color: "#06b6d4" },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="page-title gradient-text">Predictive Insights</h1>
          <p className="text-muted-foreground mt-2">AI-powered forecasting of student success and early-warning systems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {predictions.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="premium-card"
            >
              <div className="text-[10px] uppercase font-bold text-muted-foreground mb-4 tracking-widest">{p.label}</div>
              <div className="flex items-end justify-between">
                <div className="text-3xl font-black" style={{ color: p.color }}>{p.value}</div>
                <div className={`text-[10px] font-bold ${p.trend.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
                  <i className={`fas fa-caret-${p.trend.startsWith('+') ? 'up' : 'down'} mr-1`}></i>
                  {p.trend}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="premium-card">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-3">
              <i className="fas fa-user-shield text-amber-500"></i> Early Intervention List
            </h3>
            <div className="space-y-4">
              {[
                { name: "Rahul M.", risk: "High", reason: "3 consecutive late submissions" },
                { name: "Sanya K.", risk: "Medium", reason: "Significant drop in tech complexity" },
                { name: "Amit B.", risk: "Low", reason: "Low collaboration score in team chat" },
              ].map((student, idx) => (
                <div key={idx} className="flex justify-between items-center p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors group">
                  <div>
                    <div className="text-sm font-bold group-hover:text-amber-500 transition-colors">{student.name}</div>
                    <div className="text-[10px] text-muted-foreground">{student.reason}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-[10px] px-2 py-0.5 rounded-md font-black uppercase ${student.risk === 'High' ? 'bg-red-500/10 text-red-500' : student.risk === 'Medium' ? 'bg-amber-500/10 text-amber-600' : 'bg-white/5 text-muted-foreground'}`}>
                      {student.risk} Risk
                    </span>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-muted-foreground transition-colors"><i className="fas fa-envelope"></i></button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="premium-card">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-3">
              <i className="fas fa-chart-line text-primary"></i> Tech Stack Trends (Forecast)
            </h3>
            <div className="space-y-6 pt-2">
              {[
                { label: "Rust / Systems", val: 85, color: "#f97316" },
                { label: "LLM / Agents", val: 92, color: "#8b5cf6" },
                { label: "Web3 / Solidity", val: 34, color: "#3b82f6" },
                { label: "Vue / React Native", val: 68, color: "#10b981" },
              ].map((tech, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{tech.label}</span>
                    <span className="text-muted-foreground">{tech.val}% adoption</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${tech.val}%` }} transition={{ duration: 1.5, delay: idx * 0.1 }} className="h-full" style={{ background: tech.color }}></motion.div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-muted-foreground mt-8 italic text-center">
              *Projections based on current student skills, market demand, and batch interests.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
