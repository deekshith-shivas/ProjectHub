"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Layers, 
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Code2,
  Cpu
} from "lucide-react";
import { toast } from "sonner";

interface Suggestion {
  id: string;
  type: "Security" | "Performance" | "UI/UX" | "Scalability";
  title: string;
  description: string;
  impact: "High" | "Medium" | "Low";
  status: "pending" | "applied";
}

export default function AISuggestionsPage() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([
    {
      id: "1",
      type: "Security",
      title: "Hardened Auth Headers",
      description: "Implement strict CSP and sanitized headers for the project submission pipeline to prevent XSS injections.",
      impact: "High",
      status: "pending"
    },
    {
      id: "2",
      type: "Performance",
      title: "Edge Cache Optimization",
      description: "Redirect static asset delivery through institutional edge nodes to reduce latency by approximately 45%.",
      impact: "High",
      status: "pending"
    },
    {
      id: "3",
      type: "UI/UX",
      title: "Glassmorphism Depth",
      description: "Enhance backdrop-blur filters on your navigation components to meet the Command Center design spec.",
      impact: "Medium",
      status: "pending"
    },
    {
      id: "4",
      type: "Scalability",
      title: "DB Query Indexing",
      description: "Add composite indexes to the Project table (status, department) to optimize global discovery search.",
      impact: "Medium",
      status: "pending"
    }
  ]);

  const applyRefinement = (id: string) => {
    setSuggestions(prev => prev.map(s => s.id === id ? { ...s, status: "applied" } : s));
    toast.success("AI Refinement successfully scheduled for deployment");
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "High": return "text-red-500 bg-red-50 border-red-100";
      case "Medium": return "text-amber-500 bg-amber-50 border-amber-100";
      case "Low": return "text-blue-500 bg-blue-50 border-blue-100";
      default: return "text-slate-500 bg-slate-50";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Security": return <ShieldCheck className="w-5 h-5 text-red-500" />;
      case "Performance": return <Zap className="w-5 h-5 text-amber-500" />;
      case "UI/UX": return <Layers className="w-5 h-5 text-blue-500" />;
      case "Scalability": return <Cpu className="w-5 h-5 text-emerald-500" />;
      default: return <Sparkles className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-8 pb-12 text-slate-900">
      {/* ── Header ── */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-blue-600" /> Proactive Suggestions
          </h1>
          <p className="text-slate-500 mt-1 font-medium">AI-driven refinements to optimize your system architecture.</p>
        </div>
        <div className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-600/20">
          Sync Status: Optimized
        </div>
      </section>

      {/* ── Stats ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-6 bg-white border border-slate-200 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600"><AlertCircle /></div>
            <div>
               <div className="text-xs font-black uppercase text-slate-400 tracking-widest">Pending Optims</div>
               <div className="text-2xl font-black">{suggestions.filter(s => s.status === 'pending').length}</div>
            </div>
         </div>
         <div className="p-6 bg-white border border-slate-200 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600"><CheckCircle2 /></div>
            <div>
               <div className="text-xs font-black uppercase text-slate-400 tracking-widest">Applied Logic</div>
               <div className="text-2xl font-black">12</div>
            </div>
         </div>
         <div className="p-6 bg-slate-900 rounded-2xl flex items-center gap-4 text-white">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white"><Code2 /></div>
            <div>
               <div className="text-xs font-black uppercase text-blue-300 tracking-widest">AI Accuracy</div>
               <div className="text-2xl font-black">98.4%</div>
            </div>
         </div>
      </div>

      {/* ── Suggestion Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {suggestions.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group bg-white border border-slate-200 rounded-3xl p-6 flex flex-col hover:shadow-xl hover:shadow-slate-200/50 transition-all relative overflow-hidden"
          >
            <div className="flex items-start justify-between mb-6">
               <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 group-hover:scale-110 transition-all">
                  {getTypeIcon(s.type)}
               </div>
               <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md border ${getImpactColor(s.impact)}`}>
                  Impact: {s.impact}
               </span>
            </div>

            <h3 className="text-xl font-black mb-2 tracking-tight group-hover:text-blue-600 transition-colors">{s.title}</h3>
            <p className="text-sm text-slate-500 font-medium leading-relaxed mb-8 flex-1">
              {s.description}
            </p>

            <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
               <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{s.type} Suggestion</span>
               {s.status === 'applied' ? (
                 <div className="flex items-center gap-2 text-emerald-600 font-black text-xs">
                   Auto-applied <CheckCircle2 className="w-4 h-4" />
                 </div>
               ) : (
                 <button 
                  onClick={() => applyRefinement(s.id)}
                  className="flex items-center gap-2 text-blue-600 font-black text-xs hover:underline group/btn"
                 >
                   Apply Refinement <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                 </button>
               )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
