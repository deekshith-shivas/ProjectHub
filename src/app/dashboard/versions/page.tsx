"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitBranch, Plus, RotateCcw, AlertTriangle, FileCode2, Clock, GitCommit, Database, History, Save } from "lucide-react";
import "../dashboard.css";

interface Project { id: string; title: string; }
interface Version {
  id: string;
  versionNum: number;
  message: string;
  createdAt: string;
}

export default function VersionsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [versions, setVersions] = useState<Version[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [newMsg, setNewMsg] = useState("");

  useEffect(() => {
    fetch("/api/projects").then(r => r.ok && r.json()).then(data => {
      if (Array.isArray(data)) {
        setProjects(data);
        if (data.length > 0) {
          setSelectedProjectId(data[0].id);
          fetchVersions(data[0].id);
        }
      }
      setLoading(false);
    });
  }, []);

  const fetchVersions = async (pid: string) => {
    try {
      const res = await fetch("/api/versions?projectId=" + pid);
      if (res.ok) {
        setVersions(await res.json());
      }
    } catch {}
  };

  const handleCreateSnapshot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId) return;
    setCreating(true);
    try {
      const res = await fetch("/api/versions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: selectedProjectId, message: newMsg || undefined })
      });
      if (res.ok) {
        setNewMsg("");
        fetchVersions(selectedProjectId);
      }
    } catch {}
    setCreating(false);
  };

  const handleRestore = async (vid: string) => {
    if (!confirm("Confirm Restoration: This will overwrite your current live project state with this historical snapshot. Continue?")) return;
    setRestoring(true);
    try {
      const res = await fetch("/api/versions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ versionId: vid })
      });
      if (res.ok) alert("Ecosystem state successfully restored.");
    } catch {}
    setRestoring(false);
  };

  if (loading) {
    return (
      <div className="ds-container flex items-center justify-center h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-blue-100 border-t-blue-600 rounded-full" />
      </div>
    );
  }

  return (
    <div className="ds-container pb-24">
      {/* HEADER */}
      <div className="ds-header">
        <div>
          <div className="ds-breadcrumb">
             <span>Lifecycle</span> <span className="opacity-30">/</span> <span>Version Control</span>
          </div>
          <h1 className="ds-title flex items-center gap-3">
             <GitBranch className="w-10 h-10 text-blue-600" /> Snapshot Intelligence
          </h1>
          <p className="ds-subtitle">Section 6: Track project iterations, manage historical snapshots, and execute ecosystem rollbacks.</p>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="ds-card p-24 text-center border-dashed">
           <FileCode2 className="w-16 h-16 text-slate-100 mx-auto mb-6" />
           <h4 className="text-xl font-black text-slate-300">No active repositories found.</h4>
           <p className="text-sm text-slate-400 mt-2">Initialize a project to activate version control metadata.</p>
        </div>
      ) : (
        <div className="ds-grid-12">
          {/* Controls Sidebar */}
          <div className="ds-col-4 space-y-6">
            <div className="ds-card p-8">
               <div className="ds-section-title"><Database /> Active Repository</div>
               <select 
                  className="ds-input h-14 mt-4"
                  value={selectedProjectId}
                  onChange={(e) => {
                    setSelectedProjectId(e.target.value);
                    fetchVersions(e.target.value);
                  }}
                >
                  {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
               </select>
            </div>

            <div className="ds-card p-8">
               <div className="ds-section-title"><Save /> Create Signal</div>
               <form onSubmit={handleCreateSnapshot} className="mt-4 space-y-4">
                  <input 
                    type="text" 
                    placeholder="Snapshot message (e.g. Initial Submission)"
                    className="ds-input h-14"
                    value={newMsg}
                    onChange={e => setNewMsg(e.target.value)}
                  />
                  <button disabled={creating} type="submit" className="ds-btn ds-btn-p w-full justify-center py-4 shadow-xl shadow-blue-600/20">
                    {creating ? "Capturing..." : "Commit Snapshot"}
                  </button>
               </form>
            </div>

            <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl flex gap-4">
              <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
              <div>
                 <div className="text-xs font-black uppercase tracking-widest text-amber-600 mb-1">Restoration Warning</div>
                 <p className="text-[10px] font-bold text-amber-700 leading-relaxed uppercase">Historical restoration overwrites current live data permanently.</p>
              </div>
            </div>
          </div>

          {/* Timeline View */}
          <div className="ds-col-8">
            <div className="ds-card p-10 h-full">
               <div className="flex items-center justify-between mb-10">
                  <div className="ds-section-title"><History /> Version Timeline</div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{versions.length} Artifacts Locked</span>
               </div>
               
               {versions.length === 0 ? (
                 <div className="text-center py-20 border-2 border-dashed border-slate-50 rounded-3xl">
                    <History className="w-12 h-12 text-slate-100 mx-auto mb-4" />
                    <p className="text-sm font-bold text-slate-300">Timeline is currently strictly sequential.</p>
                 </div>
               ) : (
                 <div className="relative ml-4 space-y-8 before:absolute before:left-[-25px] before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
                   <AnimatePresence>
                     {versions.map((v, i) => (
                       <motion.div 
                         key={v.id} 
                         initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} 
                         className="relative"
                       >
                         <div className={`absolute left-[-29px] top-1.5 w-2 h-2 rounded-full border-2 border-white ${i===0 ? 'bg-blue-600 ring-4 ring-blue-50' : 'bg-slate-300'}`} />
                         <div className={`p-6 rounded-2xl border transition-all ${i===0 ? 'bg-blue-50/30 border-blue-100 shadow-sm' : 'bg-white border-slate-100 hover:border-blue-200'}`}>
                           <div className="flex justify-between items-start mb-4">
                              <div className="flex items-center gap-3">
                                 <span className={`text-[10px] font-black px-2 py-1 rounded border uppercase tracking-widest ${i===0 ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-100 text-slate-400 border-slate-100'}`}>Build v{v.versionNum}</span>
                                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                                   <Clock className="w-3 h-3" /> {new Date(v.createdAt).toLocaleString()}
                                 </span>
                              </div>
                              {i === 0 ? (
                                <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">Head Release</span>
                              ) : (
                                <button 
                                  disabled={restoring}
                                  onClick={() => handleRestore(v.id)}
                                  className="text-[9px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest flex items-center gap-1.5 transition"
                                >
                                  <RotateCcw className="w-3.5 h-3.5" /> Rollback
                                </button>
                              )}
                           </div>
                           <h4 className="text-sm font-black text-slate-900 flex items-center gap-3">
                              <GitCommit className="w-4 h-4 text-slate-300" /> {v.message || "Manual State Snapshot"}
                           </h4>
                         </div>
                       </motion.div>
                     ))}
                   </AnimatePresence>
                 </div>
               )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
