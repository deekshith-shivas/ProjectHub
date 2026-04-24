"use client";

import { motion } from "framer-motion";

export default function InsightsPage() {
  const stats = [
    { label: "Total Reviews", value: "142", icon: "fa-clipboard-check", color: "#8b5cf6" },
    { label: "Avg. Review Time", value: "18m", icon: "fa-clock", color: "#06b6d4" },
    { label: "Quality Score", value: "4.8/5", icon: "fa-star", color: "#f59e0b" },
    { label: "Batch Ranking", value: "#3", icon: "fa-trophy", color: "#10b981" },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="page-title gradient-text inline-block">Faculty Insights</h1>
          <p className="text-muted-foreground mt-2">Advanced performance analytics and personal evaluation metrics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="premium-card text-center group hover:border-primary/50 transition-all cursor-default"
            >
              <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center bg-white/5 transition-transform group-hover:scale-110" style={{ color: stat.color }}>
                <i className={`fas ${stat.icon} text-lg`}></i>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* AI vs Human Grading Comparison */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="premium-card"
          >
            <h3 className="font-bold text-lg mb-6 flex items-center gap-3">
              <i className="fas fa-balance-scale text-primary"></i> AI vs. Human Allocation
            </h3>
            <div className="space-y-6">
              {[
                { label: "Grading Consistency", human: 88, ai: 94 },
                { label: "Detail in Feedback", human: 95, ai: 72 },
                { label: "Speed of Response", human: 45, ai: 99 },
              ].map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{item.label}</span>
                    <span className="text-muted-foreground">Human: {item.human}% | AI: {item.ai}%</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden flex">
                    <div className="h-full bg-primary/60" style={{ width: `${item.human}%` }}></div>
                    <div className="h-full bg-indigo-500/40" style={{ width: `${item.ai}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Feedback Sentiment Analysis */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="premium-card flex flex-col"
          >
            <h3 className="font-bold text-lg mb-6">Feedback Sentiment Analysis</h3>
            <div className="flex-1 flex items-center justify-center relative py-10">
              {/* Fake Radar/Spider Chart Visual */}
              <div className="w-48 h-48 rounded-full border border-dashed border-white/10 animate-spin-slow"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">92%</div>
                  <div className="text-[10px] uppercase font-bold text-muted-foreground">Positivity</div>
                </div>
              </div>
              {/* Orbiting Labels */}
              <div className="absolute top-0 transform -translate-y-1/2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold">Constructive</div>
              <div className="absolute bottom-0 transform translate-y-1/2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold">Technical</div>
              <div className="absolute right-0 transform translate-x-1/2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold">Encouraging</div>
              <div className="absolute left-0 transform -translate-x-1/2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold">Actionable</div>
            </div>
            <p className="text-xs text-center text-muted-foreground mt-4">
              Your feedback is <strong>12% more actionable</strong> than the department average. Keep it up!
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
