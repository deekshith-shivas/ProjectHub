"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bookmark, 
  Heart, 
  ExternalLink, 
  Trash2, 
  FolderSearch, 
  Star, 
  Clock,
  LayoutGrid,
  Search,
  ArrowRight,
  User,
  MoreVertical
} from "lucide-react";
import { toast } from "sonner";

interface SavedProject {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  author: string;
  savedAt: string;
}

export default function SavedProjectsPage() {
  const [saved, setSaved] = useState<SavedProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Simulated fetch for saved projects
    setTimeout(() => {
      setSaved([
        {
          id: "1",
          title: "Quantum Ledger v2.4",
          description: "Hyper-secure academic credential verification system utilizing distributed ledger technology for institutional validation.",
          techStack: ["Solidity", "Next.js", "Ethereum", "Tailwind"],
          author: "Arjun Mehta",
          savedAt: "2024-04-12T10:30:00Z"
        },
        {
          id: "2",
          title: "EcoTrack AI Engine",
          description: "Real-time global carbon metric monitoring utilizing synchronized IoT sensor grids and proprietary transformer models.",
          techStack: ["Python", "TensorFlow", "MQTT", "Node.js"],
          author: "Sara Khan",
          savedAt: "2024-04-10T14:20:00Z"
        }
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const removeSaved = (id: string) => {
    setSaved(prev => prev.filter(p => p.id !== id));
    toast.success("Project removed from collection");
  };

  const filtered = saved.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      {/* ── Header ── */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Saved Collections</h1>
          <p className="text-slate-500 mt-1 font-medium">Your curated library of institutional innovation.</p>
        </div>
        <div className="relative w-full md:w-80">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
           <input 
            type="text" 
            placeholder="Search bookmarks..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 ring-blue-500 transition-all"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
           />
        </div>
      </section>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {[...Array(3)].map((_, i) => <div key={i} className="h-64 bg-slate-100 rounded-3xl animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-20 text-center bg-white border border-slate-200 border-dashed rounded-[2rem]">
          <FolderSearch className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <h4 className="text-lg font-bold text-slate-800">Knowledge base empty</h4>
          <p className="text-slate-500 text-sm mt-1">Explore the global repository to bookmark architectural masterpieces.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group relative bg-white border border-slate-200 rounded-3xl p-6 hover:shadow-2xl hover:shadow-slate-200 transition-all overflow-hidden flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 transition-transform group-hover:scale-110">
                    <Bookmark className="w-5 h-5 fill-current" />
                  </div>
                  <div className="flex gap-1">
                    <button 
                      onClick={() => removeSaved(project.id)}
                      className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-300 hover:text-slate-600 rounded-lg transition-all">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-2">
                   <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest bg-blue-50 px-2 py-0.5 rounded-md">Curated</span>
                   <time className="text-[10px] font-bold text-slate-400">
                     {new Date(project.savedAt).toLocaleDateString()}
                   </time>
                </div>

                <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight mb-3">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6 line-clamp-2 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-slate-50 text-slate-600 text-[9px] font-black uppercase tracking-widest rounded-lg border border-slate-100">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                     <div className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center text-white text-[10px] font-black">
                       {project.author[0]}
                     </div>
                     <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{project.author}</span>
                  </div>
                  <button className="text-blue-600 text-xs font-black flex items-center gap-1 hover:underline group-hover:gap-2 transition-all">
                    System Architecture <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
