"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, BrainCircuit, CheckCircle2, AlertCircle, RefreshCw, Zap } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface Project {
  id: string;
  title: string;
}

interface ReviewResult {
  totalScore: number;
  uiScore: number;
  logicScore: number;
  innovationScore: number;
  suggestions: string | { priority: string; text: string }[];
  tags: string | string[];
  summary: string;
}

export default function AIReviewPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [reviewResult, setReviewResult] = useState<ReviewResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/projects");
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (Array.isArray(data)) {
          setProjects(data);
          if (data.length > 0) {
            setSelectedProjectId(data[0].id);
            fetchPreviousReview(data[0].id);
          }
        }
      } catch { }
      setLoading(false);
    }
    load();
  }, []);

  const fetchPreviousReview = async (pid: string) => {
    setReviewResult(null);
    try {
      const res = await fetch("/api/ai/review?projectId=" + pid);
      if (res.ok) {
        const data = await res.json();
        if (data && data.totalScore) setReviewResult(data);
      }
    } catch { }
  };

  const handleAnalyze = async () => {
    if (!selectedProjectId) return;
    setAnalyzing(true);
    try {
      const res = await fetch("/api/ai/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: selectedProjectId })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.totalScore) setReviewResult(data);
      }
    } catch { }
    setAnalyzing(false);
  };

  const parseJson = (val: any) => {
    if (typeof val === "string") {
      try { return JSON.parse(val); } catch { return []; }
    }
    return val || [];
  };

  return (
    <div className="page space-y-6">
      <div className="pg-header">
        <div className="breadcrumb">
          <span>Student Portal</span><span className="bc-sep"> / </span><span className="bc-cur">AI Reviewer</span>
        </div>
        <h1 className="pg-title flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-violet-400" /> AI Project Reviewer
        </h1>
        <p className="pg-sub">Get instant algorithmic feedback, scores, and smart tags.</p>
      </div>

      {loading ? (
        <div className="glass-card p-8 rounded-2xl flex justify-center"><RefreshCw className="w-8 h-8 animate-spin text-p2" /></div>
      ) : projects.length === 0 ? (
        <div className="glass-card p-8 rounded-2xl text-center">
          <BrainCircuit className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <h2 className="text-xl text-white">No Projects Found</h2>
          <p className="text-white/50 text-sm mt-1">Submit a project first before running the AI Reviewer.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="glass-card p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center gap-4 border-l-4 border-l-violet-500">
            <div className="flex-1">
              <label className="text-xs text-white/50 font-semibold uppercase tracking-wider mb-2 block">Select Project to Analyze</label>
              <select
                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500"
                value={selectedProjectId}
                onChange={(e) => {
                  setSelectedProjectId(e.target.value);
                  fetchPreviousReview(e.target.value);
                }}
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id} className="bg-bg">{p.title}</option>
                ))}
              </select>
            </div>
            <div className="sm:pl-4 sm:border-l sm:border-white/10 pt-2 sm:pt-0">
              <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="w-full sm:w-auto btn btn-primary py-3 px-6 rounded-xl flex justify-center"
              >
                {analyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                {analyzing ? "Analyzing..." : "Analyze with AI"}
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {analyzing && (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-violet-500/20 flex items-center justify-center mx-auto mb-4 relative">
                  <div className="absolute inset-0 rounded-full border-t-2 border-violet-500 animate-spin"></div>
                  <BrainCircuit className="w-8 h-8 text-violet-400 animate-pulse" />
                </div>
                <h3 className="text-lg text-white font-semibold">AI is analyzing your code structure & logic...</h3>
              </motion.div>
            )}

            {!analyzing && reviewResult && (
              <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Score Panel */}
                <div className="glass-card rounded-2xl p-6 lg:col-span-1 border-t-2 border-t-cyan-500 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-bl-full blur-2xl"></div>
                  <h3 className="text-white/60 font-semibold mb-6 flex items-center gap-2 w-full"><Sparkles className="w-4 h-4" /> AI Overall Score</h3>

                  <div className="relative w-40 h-40 flex items-center justify-center mb-6">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="80" cy="80" r="70" className="stroke-white/10" strokeWidth="8" fill="none" />
                      <motion.circle
                        cx="80" cy="80" r="70"
                        className="stroke-cyan-400" strokeWidth="8" fill="none" strokeLinecap="round"
                        initial={{ strokeDasharray: "440", strokeDashoffset: "440" }}
                        animate={{ strokeDashoffset: 440 - (440 * (reviewResult.totalScore * 10)) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-extrabold text-white">{reviewResult.totalScore}</span>
                      <span className="text-xs text-white/50">OUT OF 10</span>
                    </div>
                  </div>

                  <div className="w-full space-y-3">
                    <ScoreBar label="UI / UX" score={reviewResult.uiScore} color="bg-emerald-400" />
                    <ScoreBar label="Logic / Backend" score={reviewResult.logicScore} color="bg-blue-400" />
                    <ScoreBar label="Innovation" score={reviewResult.innovationScore} color="bg-violet-400" />
                  </div>
                </div>

                {/* Suggestions & Details */}
                <div className="glass-card rounded-2xl p-6 lg:col-span-2 flex flex-col gap-6">

                  <div>
                    <h3 className="text-white/60 font-semibold mb-3">Auto-Generated AI Summary</h3>
                    <div className="bg-black/20 p-4 rounded-xl border border-white/5 text-sm text-white/80 leading-relaxed font-mono">
                      {reviewResult.summary}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-white/60 font-semibold mb-3">Detected Smart Tags</h3>
                    <div className="flex gap-2 flex-wrap">
                      {parseJson(reviewResult.tags).map((tag: string, i: number) => (
                        <span key={i} className="bg-violet-500/10 border border-violet-500/20 text-violet-300 px-3 py-1 rounded-full text-xs font-semibold">{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-white/60 font-semibold mb-3">Suggestions to Improve</h3>
                    <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                      {parseJson(reviewResult.suggestions).map((sug: any, i: number) => (
                        <div key={i} className="flex gap-3 bg-black/20 p-3 rounded-xl border border-white/5 items-start">
                          {sug.priority === "High" ? <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />}
                          <div>
                            <span className={`text-[10px] font-bold uppercase tracking-wide mb-1 block ${sug.priority === 'High' ? 'text-rose-400' : 'text-emerald-400'}`}>{sug.priority} PRIORITY</span>
                            <p className="text-sm text-white/70">{sug.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </motion.div>
            )}

            {!analyzing && !reviewResult && !loading && (
              <div className="p-8 text-center border-2 border-dashed border-white/10 rounded-2xl">
                <h3 className="text-white">Ready for Analysis</h3>
                <p className="text-white/40 text-sm mt-1">Select a project and hit analyze to see the magic.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

function ScoreBar({ label, score, color }: { label: string; score: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-white/60">{label}</span>
        <span className="text-white/90 font-bold">{score}/10</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${score * 10}%` }} transition={{ duration: 1, delay: 0.5 }} className={`h-full rounded-full ${color}`} />
      </div>
    </div>
  );
}
