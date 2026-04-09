"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Bookmark,
  ExternalLink,
  Eye,
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  TrendingUp,
  Compass,
  Filter,
  X,
  Loader2,
} from "lucide-react";
import { ProjectViewModal } from "@/components/dashboard/project-view-modal";
import { EmptyState } from "@/components/dashboard/empty-state";

/* ─── Types ─── */
interface ExploreProject {
  id: string;
  title: string;
  description: string;
  techStack: string;
  liveUrl: string;
  githubUrl: string;
  tags: string;
  status: string;
  views: number;
  student: { id: string; name: string; usn: string; avatar: string; department: string };
  likeCount: number;
  bookmarkCount: number;
  commentCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string;
}

/* ─── Constants ─── */
const DEPARTMENTS = ["BCA", "BBA", "BCom", "BSc", "BE", "ME", "BA", "BHM"];
const TECH_OPTIONS = ["React", "Next.js", "Node.js", "Python", "Java", "Flutter", "Vue.js", "MongoDB", "Firebase", "TypeScript", "Tailwind", "Django", "PHP", "Laravel"];
const STATUS_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "submitted", label: "Submitted" },
  { value: "under_review", label: "Under Review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];
const SORT_OPTIONS = [
  { value: "latest", label: "Latest", icon: ArrowUpDown },
  { value: "most_viewed", label: "Most Viewed", icon: Eye },
  { value: "most_liked", label: "Most Liked", icon: TrendingUp },
];

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  draft: { label: "Draft", color: "text-slate-300", bg: "bg-slate-500/10 border-slate-500/20" },
  submitted: { label: "Submitted", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  under_review: { label: "Under Review", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  approved: { label: "Approved", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  rejected: { label: "Rejected", color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
};

/* ─── Skeleton ─── */
function ExploreSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="glass-card rounded-xl p-5 space-y-4 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="h-5 w-3/4 rounded-lg bg-white/[0.06]" />
            <div className="h-6 w-20 rounded-lg bg-white/[0.06]" />
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full rounded bg-white/[0.04]" />
            <div className="h-3 w-4/5 rounded bg-white/[0.04]" />
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((t) => (
              <div key={t} className="h-5 w-14 rounded-md bg-white/[0.06]" />
            ))}
          </div>
          <div className="flex items-center gap-2 pt-2">
            <div className="w-8 h-8 rounded-full bg-white/[0.06]" />
            <div className="space-y-1.5">
              <div className="h-3 w-24 rounded bg-white/[0.06]" />
              <div className="h-2.5 w-16 rounded bg-white/[0.04]" />
            </div>
          </div>
          <div className="flex gap-2 pt-2 border-t border-white/[0.04]">
            {[1, 2, 3, 4].map((b) => (
              <div key={b} className="h-8 w-16 rounded-lg bg-white/[0.04]" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Helper ─── */
function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

function parseJsonArray(str: string): string[] {
  try { return JSON.parse(str); } catch { return []; }
}

/* ─── Explore Content ─── */
function ExploreContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [projects, setProjects] = useState<ExploreProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [department, setDepartment] = useState(searchParams.get("department") || "");
  const [tech, setTech] = useState(searchParams.get("tech") || "");
  const [status, setStatus] = useState(searchParams.get("status") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "latest");
  const [viewProjectId, setViewProjectId] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [likingIds, setLikingIds] = useState<Set<string>>(new Set());
  const [bookmarkingIds, setBookmarkingIds] = useState<Set<string>>(new Set());

  // Build query params
  const buildQuery = useCallback(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (department) params.set("department", department);
    if (tech) params.set("tech", tech);
    if (status) params.set("status", status);
    if (sort) params.set("sort", sort);
    return params.toString();
  }, [search, department, tech, status, sort]);

  // Fetch projects
  useEffect(() => {
    async function fetchProjects() {
      setLoading(true);
      try {
        const query = buildQuery();
        const res = await fetch(`/api/explore${query ? `?${query}` : ""}`);
        if (res.ok) {
          const data = await res.json();
          setProjects(data);
        }
      } catch {
        // Silently fail
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, [buildQuery]);

  // Like toggle
  const handleLike = async (projectId: string) => {
    setLikingIds((prev) => new Set(prev).add(projectId));
    try {
      const res = await fetch(`/api/projects/${projectId}/like`, { method: "POST" });
      if (res.ok) {
        const { liked } = await res.json();
        setProjects((prev) =>
          prev.map((p) =>
            p.id === projectId
              ? { ...p, isLiked: liked, likeCount: liked ? p.likeCount + 1 : p.likeCount - 1 }
              : p
          )
        );
      }
    } catch { /* ignore */ } finally {
      setLikingIds((prev) => {
        const next = new Set(prev);
        next.delete(projectId);
        return next;
      });
    }
  };

  // Bookmark toggle
  const handleBookmark = async (projectId: string) => {
    setBookmarkingIds((prev) => new Set(prev).add(projectId));
    try {
      const res = await fetch(`/api/projects/${projectId}/bookmark`, { method: "POST" });
      if (res.ok) {
        const { bookmarked } = await res.json();
        setProjects((prev) =>
          prev.map((p) =>
            p.id === projectId
              ? { ...p, isBookmarked: bookmarked, bookmarkCount: bookmarked ? p.bookmarkCount + 1 : p.bookmarkCount - 1 }
              : p
          )
        );
      }
    } catch { /* ignore */ } finally {
      setBookmarkingIds((prev) => {
        const next = new Set(prev);
        next.delete(projectId);
        return next;
      });
    }
  };

  // Track view
  const handleView = async (projectId: string) => {
    try { await fetch(`/api/projects/${projectId}/view`, { method: "POST" }); } catch { /* ignore */ }
    setViewProjectId(projectId);
  };

  const handleLiveUrl = async (e: React.MouseEvent, projectId: string, url: string) => {
    e.stopPropagation();
    try { await fetch(`/api/projects/${projectId}/view`, { method: "POST" }); } catch { /* ignore */ }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const hasActiveFilters = department || tech || status;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-bold text-white">Explore Projects</h1>
        <p className="text-sm text-white/40 mt-1">Discover what your batchmates have been building.</p>
      </motion.div>

      {/* Search Bar */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects by title or description..."
            className="w-full pl-11 pr-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/25 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 rounded-full text-white/30 hover:text-white/60 hover:bg-white/[0.06] transition-all"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </motion.div>

      {/* Filter Toggle + Sort Row */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        {/* Filter toggle button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
            showFilters || hasActiveFilters
              ? "bg-violet-500/15 text-violet-300 border border-violet-500/25"
              : "text-white/50 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.06] hover:text-white/70"
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {hasActiveFilters && (
            <span className="w-5 h-5 flex items-center justify-center rounded-full bg-violet-500 text-[10px] text-white font-bold">
              {[department, tech, status].filter(Boolean).length}
            </span>
          )}
        </button>

        {/* Sort Buttons */}
        <div className="flex items-center gap-1 bg-white/[0.03] rounded-xl p-1 border border-white/[0.06]">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSort(opt.value)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                sort === opt.value
                  ? "bg-violet-500/15 text-violet-300 shadow-sm"
                  : "text-white/40 hover:text-white/60 hover:bg-white/[0.04]"
              }`}
            >
              <opt.icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{opt.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Filter Row */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <Filter className="w-4 h-4 text-white/30 shrink-0" />

              {/* Department */}
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="px-3 py-2 rounded-lg text-xs font-medium text-white/60 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/30 transition-all cursor-pointer appearance-none"
              >
                <option value="" className="bg-[#0a0a1a]">All Departments</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d} className="bg-[#0a0a1a]">{d}</option>
                ))}
              </select>

              {/* Tech Stack */}
              <select
                value={tech}
                onChange={(e) => setTech(e.target.value)}
                className="px-3 py-2 rounded-lg text-xs font-medium text-white/60 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/30 transition-all cursor-pointer appearance-none"
              >
                <option value="" className="bg-[#0a0a1a]">All Technologies</option>
                {TECH_OPTIONS.map((t) => (
                  <option key={t} value={t} className="bg-[#0a0a1a]">{t}</option>
                ))}
              </select>

              {/* Status */}
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="px-3 py-2 rounded-lg text-xs font-medium text-white/60 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/30 transition-all cursor-pointer appearance-none"
              >
                <option value="" className="bg-[#0a0a1a]">All Statuses</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s.value} value={s.value} className="bg-[#0a0a1a]">{s.label}</option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  onClick={() => { setDepartment(""); setTech(""); setStatus(""); }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-red-400/70 hover:text-red-400 bg-red-500/[0.06] border border-red-500/10 hover:border-red-500/20 transition-all"
                >
                  <X className="w-3 h-3" />
                  Clear All
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Count */}
      {!loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="flex items-center gap-2 text-xs text-white/30"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>{projects.length} project{projects.length !== 1 ? "s" : ""} found</span>
          {(search || hasActiveFilters) && (
            <span className="text-white/15">
              — filtering by {search && `"${search}"`}{search && hasActiveFilters && ", "}{hasActiveFilters && !search && "applied filters"}
            </span>
          )}
        </motion.div>
      )}

      {/* Project Grid */}
      {loading ? (
        <ExploreSkeleton />
      ) : projects.length === 0 ? (
        <EmptyState
          icon={Compass}
          title="No projects found"
          description={search || hasActiveFilters ? "Try adjusting your search or filters to discover more projects." : "No projects from your batchmates yet. Be the first to share!"}
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => {
              const techStack = parseJsonArray(project.techStack);
              const sc = statusConfig[project.status] || statusConfig.draft;
              const isLiking = likingIds.has(project.id);
              const isBookmarking = bookmarkingIds.has(project.id);

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="glass-card rounded-xl p-5 flex flex-col"
                >
                  {/* Header: Title + Status */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="text-sm font-semibold text-white/80 line-clamp-1 flex-1">{project.title}</h3>
                    <span className={`shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-md border ${sc.bg} ${sc.color}`}>
                      {sc.label}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-white/40 leading-relaxed line-clamp-2 mb-3">{project.description}</p>

                  {/* Tech Stack Tags */}
                  {techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {techStack.slice(0, 4).map((t, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-violet-500/8 text-violet-300/70 border border-violet-500/10">
                          {t}
                        </span>
                      ))}
                      {techStack.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/[0.04] text-white/30 border border-white/[0.06]">
                          +{techStack.length - 4}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Student Info */}
                  <div className="flex items-center gap-2.5 mt-auto pt-3 border-t border-white/[0.04] mb-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/25 to-cyan-500/25 border border-white/[0.08] text-[10px] font-bold text-white/60 shrink-0">
                      {getInitials(project.student.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white/60 truncate">{project.student.name}</p>
                      <p className="text-[10px] text-white/25 truncate">{project.student.usn} · {project.student.department}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-1.5">
                    {/* Like */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleLike(project.id)}
                      disabled={isLiking}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-200 ${
                        project.isLiked
                          ? "bg-pink-500/15 text-pink-400 border border-pink-500/20"
                          : "text-white/35 bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:text-white/50"
                      }`}
                    >
                      {isLiking ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Heart className={`w-3 h-3 ${project.isLiked ? "fill-current" : ""}`} />
                      )}
                      <span>{project.likeCount}</span>
                    </motion.button>

                    {/* Bookmark */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleBookmark(project.id)}
                      disabled={isBookmarking}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-200 ${
                        project.isBookmarked
                          ? "bg-amber-500/15 text-amber-400 border border-amber-500/20"
                          : "text-white/35 bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:text-white/50"
                      }`}
                    >
                      {isBookmarking ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Bookmark className={`w-3 h-3 ${project.isBookmarked ? "fill-current" : ""}`} />
                      )}
                      <span>{project.bookmarkCount}</span>
                    </motion.button>

                    {/* View */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleView(project.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-white/35 bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:text-white/50 transition-all duration-200"
                    >
                      <Eye className="w-3 h-3" />
                      <span>{project.views}</span>
                    </motion.button>

                    {/* Live URL */}
                    {project.liveUrl && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => handleLiveUrl(e, project.id, project.liveUrl)}
                        className="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-cyan-400/60 bg-cyan-500/[0.06] border border-cyan-500/10 hover:bg-cyan-500/10 hover:text-cyan-400 transition-all duration-200"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span className="hidden sm:inline">Live</span>
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Project View Modal */}
      <ProjectViewModal
        isOpen={!!viewProjectId}
        onClose={() => setViewProjectId(null)}
        projectId={viewProjectId}
      />
    </div>
  );
}

/* ─── Page wrapper with Suspense ─── */
export default function ExplorePage() {
  return (
    <Suspense fallback={<ExploreSkeleton />}>
      <ExploreContent />
    </Suspense>
  );
}
