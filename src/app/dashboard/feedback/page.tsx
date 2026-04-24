"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, 
  Send, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  Search,
  ChevronRight,
  Filter,
  ArrowLeft,
  GraduationCap
} from "lucide-react";
import { toast } from "sonner";

interface FeedbackItem {
  id: string;
  projectId: string;
  projectTitle: string;
  facultyName: string;
  content: string;
  type: "Positive" | "Crucial" | "Improvement";
  createdAt: string;
}

export default function FeedbackPage() {
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState<string | "all">("all");

  const fetchFeedback = useCallback(async () => {
    try {
      const res = await fetch("/api/feedback");
      if (res.ok) {
        const data = await res.json();
        // Decorate with some mockup data for 'type' since backend might not have it yet
        setFeedback(data.map((f: any, i: number) => ({
          ...f,
          type: i % 3 === 0 ? "Crucial" : i % 3 === 1 ? "Positive" : "Improvement"
        })));
      }
    } catch {
      toast.error("Failed to sync feedback archives");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  const projects = useMemo(() => {
    const pMap = new Map();
    feedback.forEach(f => pMap.set(f.projectId, f.projectTitle));
    return Array.from(pMap.entries()).map(([id, title]) => ({ id, title }));
  }, [feedback]);

  const filteredFeedback = useMemo(() => {
    if (selectedProjectId === "all") return feedback;
    return feedback.filter(f => f.projectId === selectedProjectId);
  }, [feedback, selectedProjectId]);

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "Crucial": return "bg-red-50 text-red-600 border-red-100";
      case "Positive": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Improvement": return "bg-blue-50 text-blue-600 border-blue-100";
      default: return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Crucial": return <AlertCircle className="w-4 h-4" />;
      case "Positive": return <CheckCircle2 className="w-4 h-4" />;
      case "Improvement": return <Sparkles className="w-4 h-4" />;
      default: return <MessageSquare className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 pb-12">
      {/* ── Left Sidebar (Project Navigator) ── */}
      <aside className="w-full lg:w-80 shrink-0 space-y-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Feedback Hub</h1>
          <p className="text-slate-500 mt-1 font-medium text-sm">Review faculty evaluations and AI insights.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm shadow-slate-200/50">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest">Project Repository</h3>
          </div>
          <div className="divide-y divide-slate-100">
            <button 
              onClick={() => setSelectedProjectId("all")}
              className={`w-full p-4 text-left transition-all hover:bg-slate-50 flex items-center justify-between ${selectedProjectId === "all" ? "bg-blue-50/50 text-blue-600" : "text-slate-600"}`}
            >
              <span className="text-sm font-bold">All Evaluations</span>
              <ChevronRight className={`w-4 h-4 transition-transform ${selectedProjectId === "all" ? "rotate-90" : ""}`} />
            </button>
            {projects.map(p => (
              <button 
                key={p.id}
                onClick={() => setSelectedProjectId(p.id)}
                className={`w-full p-4 text-left transition-all hover:bg-slate-50 flex items-center justify-between ${selectedProjectId === p.id ? "bg-blue-50/50 text-blue-600" : "text-slate-600"}`}
              >
                <span className="text-sm font-bold line-clamp-1">{p.title}</span>
                <ChevronRight className={`w-4 h-4 transition-transform ${selectedProjectId === p.id ? "rotate-90" : ""}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-900 rounded-2xl text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="flex items-center gap-2 mb-3">
             <Sparkles className="w-5 h-5 text-blue-400" />
             <span className="text-xs font-black uppercase tracking-widest">AI Refinement</span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed mb-4">You have 3 critical suggestions to optimize your backend architecture for Project Alpha.</p>
          <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 rounded-xl text-xs font-bold transition-all active:scale-95">Optimize System</button>
        </div>
      </aside>

      {/* ── Main Content (Timeline) ── */}
      <main className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900">Evaluation Stream</h2>
          <div className="flex gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
             <span>Critical: {feedback.filter(f => f.type === 'Crucial').length}</span>
             <span>•</span>
             <span>Refinements: {feedback.filter(f => f.type === 'Improvement').length}</span>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-200 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : filteredFeedback.length === 0 ? (
          <div className="p-20 text-center bg-white border border-slate-200 border-dashed rounded-3xl">
             <MessageSquare className="w-12 h-12 text-slate-200 mx-auto mb-4" />
             <h4 className="text-lg font-bold text-slate-800">No evaluations found</h4>
             <p className="text-slate-500 text-sm mt-1">Feedback from faculty guides will appear here after project submission.</p>
          </div>
        ) : (
          <div className="space-y-6 relative before:absolute before:left-4 before:top-4 before:bottom-0 before:w-0.5 before:bg-slate-100">
            {filteredFeedback.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative pl-12 group"
              >
                <div className={`absolute left-0 top-1.5 w-8 h-8 rounded-full border-4 border-white shadow-md flex items-center justify-center z-10 ${getTypeStyles(item.type)}`}>
                  {getTypeIcon(item.type)}
                </div>
                
                <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <h4 className="font-black text-slate-900 tracking-tight flex items-center gap-2">
                        {item.facultyName}
                        <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase border ${getTypeStyles(item.type)}`}>
                          {item.type}
                        </span>
                      </h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{item.projectTitle}</p>
                    </div>
                    <time className="text-[10px] font-bold text-slate-400 uppercase">{new Date(item.createdAt).toLocaleDateString()}</time>
                  </div>
                  
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">
                    {item.content}
                  </p>

                  <div className="mt-6 flex items-center justify-between">
                     <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                       <GraduationCap className="w-3.5 h-3.5" /> Institutional Review Log
                     </div>
                     <button className="text-xs font-black text-blue-600 hover:underline">Refine Prototype →</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
