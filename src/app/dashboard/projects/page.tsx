"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  ExternalLink,
  Github,
  Heart,
  MessageSquare,
  Search,
  Filter,
  FolderKanban,
  Clock,
  Loader2,
} from "lucide-react";
import { ProjectFormModal } from "@/components/dashboard/project-form-modal";
import { ProjectViewModal } from "@/components/dashboard/project-view-modal";
import { DeleteConfirmDialog } from "@/components/dashboard/delete-confirm-dialog";

/* ─── Types ─── */
interface ProjectData {
  id: string;
  title: string;
  description: string;
  techStack: string;
  liveUrl: string;
  githubUrl: string;
  tags: string;
  status: string;
  views: number;
  likeCount: number;
  bookmarkCount: number;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
}

/* ─── Status Config ─── */
const statusConfig: Record<
  string,
  { label: string; color: string; bg: string; dot: string }
> = {
  draft: {
    label: "Draft",
    color: "text-white/50",
    bg: "bg-white/[0.06] border-white/[0.1]",
    dot: "bg-white/30",
  },
  submitted: {
    label: "Submitted",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    dot: "bg-blue-400",
  },
  under_review: {
    label: "Under Review",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
    dot: "bg-amber-400",
  },
  approved: {
    label: "Approved",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
    dot: "bg-emerald-400",
  },
  rejected: {
    label: "Rejected",
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/20",
    dot: "bg-red-400",
  },
};

/* ─── Status Filter Tabs ─── */
const statusTabs = [
  { value: "all", label: "All" },
  { value: "draft", label: "Draft" },
  { value: "submitted", label: "Submitted" },
  { value: "under_review", label: "Under Review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

/* ─── Card Skeleton ─── */
function CardSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-5 space-y-4 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-2">
          <div className="h-5 w-40 rounded-lg bg-white/[0.06]" />
          <div className="h-3 w-24 rounded bg-white/[0.04]" />
        </div>
        <div className="h-6 w-20 rounded-lg bg-white/[0.06]" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-white/[0.04]" />
        <div className="h-3 w-3/4 rounded bg-white/[0.04]" />
      </div>
      <div className="flex gap-1.5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-5 w-16 rounded-md bg-white/[0.04]" />
        ))}
      </div>
      <div className="h-px bg-white/[0.06]" />
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <div className="h-4 w-12 rounded bg-white/[0.04]" />
          <div className="h-4 w-12 rounded bg-white/[0.04]" />
          <div className="h-4 w-12 rounded bg-white/[0.04]" />
        </div>
        <div className="flex gap-2">
          <div className="h-8 w-8 rounded-lg bg-white/[0.04]" />
          <div className="h-8 w-8 rounded-lg bg-white/[0.04]" />
          <div className="h-8 w-8 rounded-lg bg-white/[0.04]" />
        </div>
      </div>
    </div>
  );
}

/* ─── Project Card ─── */
function ProjectCard({
  project,
  onView,
  onEdit,
  onDelete,
}: {
  project: ProjectData;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const techStack: string[] = (() => {
    try {
      return JSON.parse(project.techStack || "[]");
    } catch {
      return [];
    }
  })();

  const status = statusConfig[project.status] ?? statusConfig.draft;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="glass-card rounded-2xl p-5 flex flex-col group"
    >
      {/* Top: Title + Status */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-sm font-semibold text-white/80 group-hover:text-white/95 transition-colors line-clamp-1">
          {project.title}
        </h3>
        <span
          className={`shrink-0 inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg border ${status.bg} ${status.color}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
          {status.label}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-white/35 leading-relaxed line-clamp-2 mb-4 flex-1">
        {project.description || "No description provided."}
      </p>

      {/* Tech Stack Pills */}
      {techStack.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {techStack.slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-violet-500/10 text-violet-300 border border-violet-500/15"
            >
              {tech}
            </span>
          ))}
          {techStack.length > 4 && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium text-white/25 bg-white/[0.04] border border-white/[0.06]">
              +{techStack.length - 4}
            </span>
          )}
        </div>
      )}

      {/* Divider */}
      <div className="h-px bg-white/[0.06] mb-4" />

      {/* Bottom: Stats + Actions */}
      <div className="flex items-center justify-between">
        {/* Stats */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[11px] text-white/25">
            <Eye className="w-3 h-3" />
            <span>{project.views}</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-white/25">
            <Heart className="w-3 h-3" />
            <span>{project.likeCount}</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-white/25">
            <MessageSquare className="w-3 h-3" />
            <span>{project.commentCount}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={onView}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-white/25 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200"
            title="View"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onEdit}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-white/25 hover:text-violet-400 hover:bg-violet-500/10 transition-all duration-200"
            title="Edit"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onDelete}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-white/25 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
            title="Delete"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Date */}
      <div className="flex items-center gap-1.5 text-[10px] text-white/15 mt-3">
        <Clock className="w-3 h-3" />
        <span>
          {new Date(project.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>
    </motion.div>
  );
}

/* ─── Main Page ─── */
export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStatus, setActiveStatus] = useState("all");

  // Modal states
  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectData | null>(
    null
  );
  const [viewOpen, setViewOpen] = useState(false);
  const [viewingProjectId, setViewingProjectId] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  // Fetch projects
  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    let filtered = projects;

    // Filter by status
    if (activeStatus !== "all") {
      filtered = filtered.filter((p) => p.status === activeStatus);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [projects, activeStatus, searchQuery]);

  // Handlers
  const handleOpenCreate = useCallback(() => {
    setEditingProject(null);
    setFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((project: ProjectData) => {
    setEditingProject(project);
    setFormOpen(true);
  }, []);

  const handleFormSaved = useCallback(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleView = useCallback((project: ProjectData) => {
    setViewingProjectId(project.id);
    setViewOpen(true);
  }, []);

  const handleDeleteClick = useCallback((project: ProjectData) => {
    setDeletingProjectId(project.id);
    setDeleteOpen(true);
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    if (!deletingProjectId) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/projects/${deletingProjectId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== deletingProjectId));
      }
    } catch {
      // Silently fail
    } finally {
      setDeleting(false);
      setDeleteOpen(false);
      setDeletingProjectId(null);
    }
  }, [deletingProjectId]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-white">My Projects</h1>
          <p className="text-sm text-white/40 mt-1">
            Manage and track your project submissions
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow duration-300 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          New Project
        </motion.button>
      </motion.div>

      {/* Search + Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="space-y-4"
      >
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by title..."
            className="w-full pl-11 pr-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <Filter className="w-4 h-4 text-white/20 shrink-0" />
          {statusTabs.map((tab) => {
            const isActive = activeStatus === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveStatus(tab.value)}
                className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-violet-500/15 text-violet-300 border border-violet-500/25"
                    : "text-white/35 hover:text-white/55 hover:bg-white/[0.04] border border-transparent"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : filteredProjects.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onView={() => handleView(project)}
                onEdit={() => handleOpenEdit(project)}
                onDelete={() => handleDeleteClick(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center py-20 px-4 text-center"
        >
          <div className="relative mb-6">
            <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <FolderKanban className="w-9 h-9 text-white/[0.15]" strokeWidth={1.5} />
            </div>
            <div className="absolute inset-0 -z-10 w-20 h-20 rounded-2xl bg-violet-500/[0.05] blur-xl" />
          </div>

          <h3 className="text-lg font-semibold text-white/70 mb-2">
            {searchQuery || activeStatus !== "all"
              ? "No projects found"
              : "No projects yet"}
          </h3>
          <p className="text-sm text-white/30 max-w-sm leading-relaxed mb-6">
            {searchQuery || activeStatus !== "all"
              ? "Try adjusting your search or filter criteria."
              : "Start building your academic portfolio by creating your first project."}
          </p>

          {!searchQuery && activeStatus === "all" && (
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow duration-300"
            >
              <Plus className="w-4 h-4" />
              Create Your First Project
            </motion.button>
          )}
        </motion.div>
      )}

      {/* Project count */}
      {!loading && projects.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-xs text-white/20"
        >
          Showing {filteredProjects.length} of {projects.length} projects
        </motion.p>
      )}

      {/* ─── Modals ─── */}
      <ProjectFormModal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingProject(null);
        }}
        project={editingProject}
        onSaved={handleFormSaved}
      />

      <ProjectViewModal
        isOpen={viewOpen}
        onClose={() => {
          setViewOpen(false);
          setViewingProjectId(null);
        }}
        projectId={viewingProjectId}
      />

      <DeleteConfirmDialog
        isOpen={deleteOpen}
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setDeleteOpen(false);
          setDeletingProjectId(null);
        }}
        title="Delete Project?"
        description="This action cannot be undone. This will permanently delete the project and all associated data including likes, bookmarks, and comments."
      />
    </div>
  );
}
