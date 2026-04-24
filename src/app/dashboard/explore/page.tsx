"use client";

import { useState, useEffect, useCallback, Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bookmark,
  Heart,
  Eye,
  Globe,
  Filter,
  ChevronDown,
  X,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

interface ExploreProject {
  id: string;
  title: string;
  description: string;
  techStack: string;
  status: string;
  views: number;
  updatedAt: string;
  student: {
    name: string;
    department: string;
    year: string;
  };
  _count: {
    likes?: number;
    bookmarks?: number;
  };
  likeCount?: number;
  bookmarkCount?: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

const departments = ["All", "CS", "IT", "SE", "ECE", "ME", "Civil"];

function ExploreSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-72 bg-slate-200 rounded-2xl animate-pulse" />
      ))}
    </div>
  );
}

function ExploreContent() {
  const [projects, setProjects] = useState<ExploreProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");

  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch("/api/explore");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch {
      toast.error("Failed to sync global registry");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filtered = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = selectedDept === "All" || p.student.department === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [projects, searchQuery, selectedDept]);

  const toggleLike = async (id: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== id) return p;
      const isLiked = !p.isLiked;
      const currentLikes = p.likeCount ?? p._count?.likes ?? 0;
      return { 
        ...p, 
        isLiked, 
        likeCount: isLiked ? currentLikes + 1 : Math.max(0, currentLikes - 1)
      };
    }));
    toast.success("Engagement record updated");
  };

  const toggleBookmark = async (id: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== id) return p;
      const isBookmarked = !p.isBookmarked;
      const currentBookmarks = p.bookmarkCount ?? p._count?.bookmarks ?? 0;
      return { 
        ...p, 
        isBookmarked,
        bookmarkCount: isBookmarked ? currentBookmarks + 1 : Math.max(0, currentBookmarks - 1)
      };
    }));
    toast.success("Project saved to collections");
  };

  return (
    <div className="space-y-8 pb-12">
      {/* ── Header ── */}
      <section>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Explore Projects</h1>
        <p className="text-slate-500 mt-1 font-medium">Discover and learn from batchmates across the institution.</p>
      </section>

      {/* ── Search & Filter ── */}
      <section className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search projects by title, tech or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium"
          />
        </div>
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"><Filter className="w-4 h-4" /></div>
          <select 
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="pl-11 pr-10 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 outline-none hover:border-blue-500 transition-all appearance-none cursor-pointer"
          >
            {departments.map(dept => <option key={dept} value={dept}>{dept} Department</option>)}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
      </section>

      {/* ── Grid ── */}
      {loading ? <ExploreSkeleton /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col group"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400"></div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md">
                      {project.student.department}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                      {project.student.year || "3rd Year"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => toggleLike(project.id)}
                      className={`p-2 rounded-lg transition-all ${project.isLiked ? 'text-red-500 bg-red-50' : 'text-slate-300 hover:text-red-400 hover:bg-slate-50'}`}
                    >
                      <Heart className={`w-4 h-4 ${project.isLiked ? 'fill-current' : ''}`} />
                    </button>
                    <button 
                      onClick={() => toggleBookmark(project.id)}
                      className={`p-2 rounded-lg transition-all ${project.isBookmarked ? 'text-amber-500 bg-amber-50' : 'text-slate-300 hover:text-amber-400 hover:bg-slate-50'}`}
                    >
                      <Bookmark className={`w-4 h-4 ${project.isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-tight">by {project.student.name || "Anonymous"}</p>
                  <p className="text-sm text-slate-500 mt-3 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                  {(() => {
                    try {
                      const tags = JSON.parse(project.techStack || '[]');
                      return Array.isArray(tags) ? tags.slice(0, 3) : [];
                    } catch { return []; }
                  })().map((tag: string) => (
                    <span key={tag} className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-lg">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-100">
                  <div className="flex items-center gap-4 text-slate-400">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span className="text-xs font-bold">{project.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      <span className="text-xs font-bold">{project.likeCount ?? project._count?.likes ?? 0}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bookmark className="w-4 h-4" />
                      <span className="text-xs font-bold">{project.bookmarkCount ?? project._count?.bookmarks ?? 0}</span>
                    </div>
                  </div>
                  <Link href={`/dashboard/projects/${project.id}`} className="text-xs font-black text-blue-600 flex items-center gap-1 hover:underline">
                    View Arch <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<ExploreSkeleton />}>
      <ExploreContent />
    </Suspense>
  );
}
