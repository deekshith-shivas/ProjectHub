"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  FileText,
  Send,
  Save,
  ChevronRight,
  ChevronLeft,
  Code2,
  Rocket,
  Layers,
  Search,
  CheckCircle2,
  Trash2,
  Edit3,
  Upload,
  Globe,
  Github,
  AlertCircle,
  Archive,
  Terminal,
  Cpu
} from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const steps = [
  { id: 1, title: "Architecture", desc: "Core Identifiers", icon: Layers },
  { id: 2, title: "Technological Matrix", desc: "Stack & Logic", icon: Cpu },
  { id: 3, title: "Asset Deployment", desc: "Source & Media", icon: Archive },
  { id: 4, title: "Final Review", desc: "Institutional Launch", icon: Rocket }
];

export default function SubmitProjectPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"create" | "drafts">("create");
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [drafts, setDrafts] = useState<any[]>([]);

  // Form State
  const [form, setForm] = useState({
    title: "",
    description: "",
    techStack: [] as string[],
    githubUrl: "",
    liveUrl: ""
  });
  const [newTag, setNewTag] = useState("");

  const fetchDrafts = useCallback(async () => {
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setDrafts(data.filter((p: any) => p.status.toLowerCase() === 'draft'));
      }
    } catch { }
  }, []);

  useEffect(() => {
    if (activeTab === "drafts") fetchDrafts();
  }, [activeTab, fetchDrafts]);

  const addTag = () => {
    if (newTag && !form.techStack.includes(newTag)) {
      setForm({ ...form, techStack: [...form.techStack, newTag] });
      setNewTag("");
    }
  };

  const handleAction = async (isFinal: boolean) => {
    if (!form.title) return toast.error("System title is required for deployment");
    setLoading(true);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          techStack: JSON.stringify(form.techStack),
          status: isFinal ? "Submitted" : "Draft"
        })
      });
      if (res.ok) {
        toast.success(isFinal ? "Institutional launch sequence initiated" : "Structural draft preserved");
        router.push("/dashboard/projects");
      }
    } catch {
      toast.error("Deployment failure: Check system logs");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12 text-slate-900">
      {/* ── Header ── */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Deployment Studio</h1>
          <p className="text-slate-500 mt-1 font-medium">Initialize and transmit your project architecture to the review pipeline.</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab("create")}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === "create" ? "bg-white text-blue-600 shadow-md" : "text-slate-500 hover:text-slate-900"}`}
          >
            New Project
          </button>
          <button
            onClick={() => setActiveTab("drafts")}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === "drafts" ? "bg-white text-blue-600 shadow-md" : "text-slate-500 hover:text-slate-900"}`}
          >
            Drafts ({drafts.length})
          </button>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {activeTab === "create" ? (
          <motion.div
            key="create"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col lg:flex-row gap-8"
          >
            {/* ── Progress Sidebar ── */}
            <aside className="w-full lg:w-80 space-y-4">
               {steps.map((s) => (
                 <div
                   key={s.id}
                   className={`p-6 rounded-[2rem] border transition-all flex items-center gap-4 relative overflow-hidden ${
                     currentStep === s.id ? "bg-white border-blue-200 shadow-xl shadow-blue-600/5 ring-1 ring-blue-100" : "bg-white/50 border-slate-100"
                   }`}
                 >
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                     currentStep >= s.id ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "bg-slate-100 text-slate-400"
                   }`}>
                      {currentStep > s.id ? <CheckCircle2 className="w-6 h-6" /> : <s.icon className="w-6 h-6" />}
                   </div>
                   <div>
                      <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">Phase 0{s.id}</div>
                      <div className={`font-black tracking-tight ${currentStep === s.id ? "text-slate-900" : "text-slate-400 font-bold"}`}>{s.title}</div>
                   </div>
                   {currentStep === s.id && <motion.div layoutId="activeStep" className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-blue-600 rounded-full" />}
                 </div>
               ))}

               <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white overflow-hidden relative group mt-8">
                  <div className="relative z-10">
                     <h4 className="text-lg font-black italic mb-2 tracking-tight">Institutional Guideline</h4>
                     <p className="text-xs text-slate-400 font-medium leading-relaxed uppercase tracking-wide">Ensure your technological matrix aligns with BCA department standards before final transmission.</p>
                  </div>
                  <Terminal className="absolute -bottom-8 -right-8 w-32 h-32 opacity-10 group-hover:scale-110 transition-transform" />
               </div>
            </aside>

            {/* ── Main Studio ── */}
            <main className="flex-1 bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 flex flex-col overflow-hidden min-h-[600px]">
               <div className="p-8 md:p-12 flex-1">
                  <AnimatePresence mode="wait">
                     {currentStep === 1 && (
                       <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                          <div>
                             <h3 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                                <Layers className="w-6 h-6 text-blue-600" /> Core Architecture
                             </h3>
                             <p className="text-slate-500 text-sm font-medium mt-1 uppercase tracking-widest">Define the unique identifiers for your innovation.</p>
                          </div>

                          <div className="space-y-8">
                             <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">System Title</label>
                                <input 
                                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-blue-500 transition-all" 
                                  placeholder="Neural Nexus AI v1.0"
                                  value={form.title}
                                  onChange={e => setForm({...form, title: e.target.value})}
                                />
                             </div>
                             <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Structural Abstract</label>
                                <textarea 
                                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-blue-500 transition-all min-h-[200px]" 
                                  placeholder="Deep-dive into the objectives, architecture, and expected impact of this deployment..."
                                  value={form.description}
                                  onChange={e => setForm({...form, description: e.target.value})}
                                />
                             </div>
                          </div>
                       </motion.div>
                     )}

                     {currentStep === 2 && (
                       <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                          <div>
                             <h3 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                                <Cpu className="w-6 h-6 text-blue-600" /> Technological Matrix
                             </h3>
                             <p className="text-slate-500 text-sm font-medium mt-1 uppercase tracking-widest">Register the libraries and engines powering this project.</p>
                          </div>

                          <div className="space-y-6">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Integrated Logic Packs</label>
                             <div className="flex gap-2">
                                <input 
                                  className="flex-1 bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-blue-500" 
                                  placeholder="Next.js, Tailwind, Prism..." 
                                  value={newTag}
                                  onChange={e => setNewTag(e.target.value)}
                                  onKeyDown={e => e.key === 'Enter' && addTag()}
                                />
                                <button onClick={addTag} className="px-8 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg active:scale-95">Register</button>
                             </div>
                             
                             <div className="flex flex-wrap gap-3 mt-4">
                                {form.techStack.length > 0 ? (
                                  form.techStack.map(tag => (
                                    <span key={tag} className="px-5 py-2.5 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group">
                                       {tag}
                                       <button onClick={() => setForm({...form, techStack: form.techStack.filter(t => t !== tag)})} className="hover:text-red-500 transition-colors">
                                          <Plus className="w-3 h-3 rotate-45 transform" />
                                       </button>
                                    </span>
                                  ))
                                ) : (
                                  <div className="p-8 w-full border border-dashed border-slate-200 rounded-2xl text-center text-slate-400 text-xs font-medium uppercase tracking-widest">
                                     Matrix currently empty. Add parameters above.
                                  </div>
                                )}
                             </div>
                          </div>
                       </motion.div>
                     )}

                     {currentStep === 3 && (
                       <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                          <div>
                             <h3 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                                <Archive className="w-6 h-6 text-blue-600" /> Asset Hub
                             </h3>
                             <p className="text-slate-500 text-sm font-medium mt-1 uppercase tracking-widest">Provide the endpoints for source code and live verification.</p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                             <div className="space-y-4">
                                <div className="flex items-center gap-2 text-slate-900 font-bold">
                                   <Github className="w-4 h-4" /> <span>Source Repository</span>
                                </div>
                                <input 
                                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-blue-500 transition-all italic" 
                                  placeholder="https://github.com/identity/nexus"
                                  value={form.githubUrl}
                                  onChange={e => setForm({...form, githubUrl: e.target.value})}
                                />
                             </div>
                             <div className="space-y-4">
                                <div className="flex items-center gap-2 text-slate-900 font-bold">
                                   <Globe className="w-4 h-4" /> <span>Production URI</span>
                                </div>
                                <input 
                                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-blue-500 transition-all italic" 
                                  placeholder="https://nexus-deploy.vercel.app"
                                  value={form.liveUrl}
                                  onChange={e => setForm({...form, liveUrl: e.target.value})}
                                />
                             </div>
                          </div>

                          <div className="p-10 border border-dashed border-blue-200 bg-blue-50/20 rounded-[2rem] text-center group cursor-pointer hover:bg-blue-50 transition-all">
                             <div className="w-16 h-16 rounded-3xl bg-blue-100 flex items-center justify-center text-blue-600 mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <Upload className="w-8 h-8" />
                             </div>
                             <h4 className="font-black text-slate-900 mb-1">Visual Documentation</h4>
                             <p className="text-xs text-slate-400 font-black uppercase tracking-widest">Drag & Drop architectural screenshots</p>
                          </div>
                       </motion.div>
                     )}

                     {currentStep === 4 && (
                       <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                          <div className="text-center">
                             <div className="w-20 h-20 rounded-[2rem] bg-blue-600 text-white flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-600/40">
                                <Rocket className="w-10 h-10" />
                             </div>
                             <h3 className="text-3xl font-black text-slate-900 tracking-tight">Deployment Ready</h3>
                             <p className="text-slate-500 font-medium mt-2 uppercase tracking-widest">Review your parameters before institutional broadcast.</p>
                          </div>

                          <div className="bg-slate-50 rounded-[2rem] p-8 space-y-6">
                             <div className="grid grid-cols-2 gap-8 border-b border-slate-200 pb-6">
                                <div>
                                   <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Architecture</div>
                                   <div className="font-black text-slate-900">{form.title || "Untitled Blueprint"}</div>
                                </div>
                                <div>
                                   <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Matrix Status</div>
                                   <div className="font-black text-emerald-600">{form.techStack.length} Modules Registered</div>
                                </div>
                             </div>
                             <div className="flex items-center gap-3">
                                <AlertCircle className="w-4 h-4 text-amber-500" />
                                <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Transmitting this deployment will lock edits during the review cycle.</p>
                             </div>
                          </div>
                       </motion.div>
                     )}
                  </AnimatePresence>
               </div>

               <div className="p-8 md:p-12 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <button
                    disabled={currentStep === 1}
                    onClick={() => setCurrentStep(prev => prev - 1)}
                    className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-black text-xs uppercase tracking-widest transition-all disabled:opacity-0"
                  >
                    <ChevronLeft className="w-4 h-4" /> Structural Recall
                  </button>
                  <div className="flex gap-4">
                    <button onClick={() => handleAction(false)} className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all shadow-sm">
                       Draft Archive
                    </button>
                    {currentStep === 4 ? (
                      <button onClick={() => handleAction(true)} disabled={loading} className="px-10 py-3 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/30 active:scale-95">
                        {loading ? "Deploying..." : "Initiate Launch"}
                      </button>
                    ) : (
                      <button onClick={() => setCurrentStep(prev => prev + 1)} className="px-10 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl active:scale-95">
                        Continue Phase <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
               </div>
            </main>
          </motion.div>
        ) : (
          <motion.div
            key="drafts"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {drafts.length === 0 ? (
              <div className="col-span-full py-32 text-center bg-white border border-slate-200 border-dashed rounded-[3rem]">
                <FileText className="w-16 h-16 text-slate-100 mx-auto mb-6" />
                <h4 className="text-xl font-black text-slate-300">Archive repository empty.</h4>
                <button onClick={() => setActiveTab("create")} className="mt-6 px-10 py-3 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/30">Initialize Project</button>
              </div>
            ) : (
              drafts.map((d) => (
                <div key={d.id} className="bg-white border border-slate-200 rounded-[2.5rem] p-8 hover:shadow-2xl transition-all group overflow-hidden relative">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center mb-6">
                    <Save className="w-5 h-5" />
                  </div>
                  <h4 className="text-xl font-black text-slate-900 truncate mb-2">{d.title}</h4>
                  <p className="text-xs text-slate-500 font-medium line-clamp-2 mb-8 leading-relaxed uppercase tracking-tight">{d.description}</p>
                  <div className="flex gap-2">
                    <button className="flex-1 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2 italic">
                       Restore Logic <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="p-3 bg-red-50 text-red-600 border border-red-100 rounded-xl hover:bg-red-100 transition-all">
                       <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
