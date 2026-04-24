"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Eye,
  Edit3,
  Trash2,
  Send,
  MoreVertical,
  FolderOpen,
  Heart,
  Bookmark,
  Filter,
  X,
  Github,
  Link as LinkIcon
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string;
  status: string;
  views: number;
  updatedAt: string;
  _count?: {
    likes: number;
    bookmarks: number;
  };
}

const statusFilters = [
  { label: "All", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Submitted", value: "submitted" },
  { label: "In Review", value: "in_review" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

export default function MyProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch (err) {
      toast.error("Failed to sync repository");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filtered = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === "all" || p.status.toLowerCase() === activeTab.toLowerCase();
      return matchesSearch && matchesTab;
    });
  }, [projects, searchQuery, activeTab]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'bg-emerald-500';
      case 'submitted': return 'bg-blue-500';
      case 'in_review': return 'bg-amber-500';
      case 'rejected': return 'bg-red-500';
      case 'draft': return 'bg-slate-400';
      default: return 'bg-slate-200';
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm("Are you sure? This action is permanent.")) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Project purged from archives");
        fetchProjects();
      }
    } catch {
      toast.error("Purge failed");
    }
  };

  const transitionProject = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        toast.success(`Project transitioned to ${newStatus}`);
        fetchProjects();
      }
    } catch {
      toast.error("Transition failed");
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* ── Header ── */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">My Projects</h1>
          <p className="text-slate-500 mt-1 font-medium">Manage and track your academic project lifecycle.</p>
        </div>
        <Link 
          href="/dashboard/submit" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
        >
          <Plus className="w-5 h-5" /> Initialize New Project
        </Link>
      </section>

      {/* ── Filters & Search ── */}
      <section className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full lg:w-auto scrollbar-hide">
          {statusFilters.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === tab.value 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                  : "bg-white text-slate-500 hover:bg-slate-50 border border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
          />
        </div>
      </section>

      {/* ── Project Grid ── */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 bg-slate-200 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-20 text-center bg-white border border-slate-200 border-dashed rounded-3xl">
          <FolderOpen className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800">No projects found</h3>
          <p className="text-slate-500 text-sm mt-1 mb-6">Start your journey by creating a new project archive.</p>
          <Link href="/dashboard/submit" className="text-blue-600 font-bold hover:underline">
            Initialize Project Now →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col group"
            >
              <div className={`h-1 w-full ${getStatusColor(project.status)}`}></div>
              
              <div className="p-6 flex-1 space-y-4">
                <div className="flex items-start justify-between">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${
                    project.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : 
                    project.status === 'Draft' ? 'bg-slate-50 text-slate-500' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {project.status}
                  </span>
                  <button className="text-slate-300 hover:text-slate-600 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {(() => {
                    try {
                      const tags = JSON.parse(project.techStack || '[]');
                      return Array.isArray(tags) ? tags.slice(0, 3) : [];
                    } catch { return []; }
                  })().map((tag: string) => (
                    <span key={tag} className="text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-slate-400 pt-2">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span className="text-xs font-bold">{project.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span className="text-xs font-bold">{project._count?.likes || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bookmark className="w-4 h-4" />
                    <span className="text-xs font-bold">{project._count?.bookmarks || 0}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 grid grid-cols-2 gap-2">
                {['Draft', 'Rejected'].includes(project.status) ? (
                  <>
                    <Link href={`/dashboard/submit?id=${project.id}`} className="flex items-center justify-center gap-2 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-100 transition-all">
                      <Edit3 className="w-4 h-4" /> Edit
                    </Link>
                    <button 
                      onClick={() => transitionProject(project.id, "Submitted")}
                      className="flex items-center justify-center gap-2 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all"
                    >
                      <Send className="w-4 h-4" /> Submit
                    </button>
                  </>
                ) : (
                  <Link href={`/dashboard/projects/${project.id}`} className="col-span-2 flex items-center justify-center gap-2 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-100 transition-all">
                    <Eye className="w-4 h-4" /> View Analysis
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
