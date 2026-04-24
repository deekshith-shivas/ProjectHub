"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function AiStudioPage() {
  const [isAnalysing, setIsAnalysing] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const aiInsights = [
    { title: "Logical Consistency", score: 85, status: "Good", color: "#10b981" },
    { title: "Security Best Practices", score: 92, status: "Excellent", color: "#8b5cf6" },
    { title: "Code Complexity", score: 64, status: "Moderate", color: "#f59e0b" },
    { title: "Innovation Factor", score: 78, status: "High", color: "#06b6d4" },
  ];

  return (
    <div className="p-8">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto"
      >
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="page-title gradient-text">AI Assistant Studio</h1>
            <p className="text-muted-foreground mt-2">Next-gen AI review engine for deep academic evaluation.</p>
          </div>
          <button 
            onClick={() => { setIsAnalysing(true); setTimeout(() => setIsAnalysing(false), 2000); }}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${isAnalysing ? 'bg-muted cursor-not-allowed' : 'bg-primary hover:scale-105 active:scale-95 shadow-lg shadow-primary/25'}`}
          >
            {isAnalysing ? (
              <span className="flex items-center gap-2">
                <i className="fas fa-spinner fa-spin"></i> Neural Analysis...
              </span>
            ) : "🚀 Run Complete Audit"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* AI Metrics */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiInsights.map((insight, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="premium-card"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-lg">{insight.title}</h3>
                  <span className="text-sm font-medium px-2 py-1 rounded-md" style={{ background: `${insight.color}20`, color: insight.color }}>
                    {insight.status}
                  </span>
                </div>
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-bold">{insight.score}%</span>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden mb-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${insight.score}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full"
                      style={{ background: insight.color }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div variants={itemVariants} className="lg:col-span-2 premium-card">
              <h3 className="font-semibold text-xl mb-6 flex items-center gap-3">
                <i className="fas fa-brain text-purple-400"></i> Auto-Generated Rubric Feedback
              </h3>
              <div className="space-y-4">
                {[
                  "System architecture demonstrates high modularity and clean separation of concerns.",
                  "Exception handling is missing in critical data-processing blocks; consider adding global try-catch.",
                  "Performance optimization: Image assets are not lazy-loaded, impacting LCP by ~1.2s.",
                  "Excellent use of TypeScript interfaces for Type Safety."
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <i className={`fas ${i === 1 || i === 2 ? 'fa-exclamation-triangle text-amber-500' : 'fa-check-circle text-emerald-500'} mt-1`}></i>
                    <p className="text-sm text-secondary-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar Tools */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="premium-card">
              <h3 className="font-semibold mb-4 text-primary">Comparison Engine</h3>
              <p className="text-xs text-muted-foreground mb-4">Benchmarking against top projects in 2024 category.</p>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Logic Efficiency</span>
                  <span className="text-emerald-400">+12% vs Batch Avg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>UI/UX Polish</span>
                  <span className="text-amber-400">-4% vs Top 10</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="premium-card bg-primary/5 border-primary/20">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <i className="fas fa-certificate text-amber-500"></i> AI Recommendation
              </h3>
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                <p className="text-sm font-medium italic">"Highly publishable research paper potential in the Sustainable Tech domain. Recommended for Research Lab endorsement."</p>
              </div>
              <button className="w-full mt-4 py-2 bg-primary/20 hover:bg-primary/30 rounded-lg text-sm font-semibold transition-colors">
                Apply Endorsement
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
