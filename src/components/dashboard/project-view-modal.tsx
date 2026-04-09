"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  Eye,
  Heart,
  MessageSquare,
  Clock,
  User,
  Loader2,
  Send,
  Globe,
} from "lucide-react";

/* ─── Types ─── */
interface CommentData {
  id: string;
  content: string;
  authorName: string;
  createdAt: string;
  student: {
    name: string;
    avatar: string;
    usn: string;
  } | null;
  replies: CommentData[];
}

interface ProjectDetail {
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
  commentCount: number;
  student: {
    name: string;
    usn: string;
    avatar: string;
    department: string;
  };
  comments: CommentData[];
  createdAt: string;
  updatedAt: string;
}

interface ProjectViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string | null;
}

/* ─── Status Badge ─── */
const statusConfig: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  draft: {
    label: "Draft",
    color: "text-white/50",
    bg: "bg-white/[0.06] border-white/[0.1]",
  },
  submitted: {
    label: "Submitted",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  under_review: {
    label: "Under Review",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
  },
  approved: {
    label: "Approved",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
  },
  rejected: {
    label: "Rejected",
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/20",
  },
};

/* ─── Skeleton ─── */
function ViewSkeleton() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="h-5 w-48 rounded-lg bg-white/[0.06]" />
        <div className="h-6 w-24 rounded-lg bg-white/[0.06]" />
      </div>
      <div className="h-px bg-white/[0.06]" />
      <div className="space-y-3">
        <div className="h-4 w-full rounded bg-white/[0.04]" />
        <div className="h-4 w-5/6 rounded bg-white/[0.04]" />
        <div className="h-4 w-3/4 rounded bg-white/[0.04]" />
      </div>
      <div className="flex gap-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-6 w-20 rounded-lg bg-white/[0.06]" />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 rounded-xl bg-white/[0.04]" />
        ))}
      </div>
    </div>
  );
}

/* ─── Comment Item ─── */
function CommentItem({ comment }: { comment: CommentData }) {
  const displayName = comment.student?.name || comment.authorName || "Anonymous";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-500/30 border border-white/[0.08] text-[10px] font-bold text-white/70 shrink-0">
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          {/* Name + Date */}
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-white/70">
              {displayName}
            </span>
            <span className="text-[10px] text-white/20">
              {new Date(comment.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>

          {/* Content */}
          <p className="text-sm text-white/50 leading-relaxed">
            {comment.content}
          </p>
        </div>
      </div>

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="ml-11 pl-4 border-l border-white/[0.06] space-y-3">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Project View Modal ─── */
export function ProjectViewModal({
  isOpen,
  onClose,
  projectId,
}: ProjectViewModalProps) {
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  // Fetch project details
  useEffect(() => {
    if (!isOpen || !projectId) return;

    async function fetchProject() {
      setLoading(true);
      try {
        const res = await fetch(`/api/projects/${projectId}`);
        if (res.ok) {
          const data = await res.json();
          setProject(data);
        }
      } catch {
        // Silently fail
      } finally {
        setLoading(false);
      }
    }
    fetchProject();
  }, [isOpen, projectId]);

  // Parse JSON arrays
  const techStack: string[] = (() => {
    try {
      return JSON.parse(project?.techStack || "[]");
    } catch {
      return [];
    }
  })();
  const tags: string[] = (() => {
    try {
      return JSON.parse(project?.tags || "[]");
    } catch {
      return [];
    }
  })();

  const status = statusConfig[project?.status ?? "draft"] ?? statusConfig.draft;

  const handleSubmitComment = async () => {
    if (!commentText.trim() || !projectId) return;

    setSubmittingComment(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          content: commentText.trim(),
        }),
      });

      if (res.ok) {
        setCommentText("");
        // Re-fetch project to get updated comments
        const projRes = await fetch(`/api/projects/${projectId}`);
        if (projRes.ok) {
          setProject(await projRes.json());
        }
      }
    } catch {
      // Silently fail
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleClose = useCallback(() => {
    setProject(null);
    setCommentText("");
    onClose();
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="relative w-full max-w-2xl glass-strong rounded-2xl overflow-hidden max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Glow effects */}
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-violet-500/[0.06] blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-cyan-500/[0.04] blur-3xl pointer-events-none" />

              {/* Header */}
              <div className="relative flex items-center justify-between px-6 py-5 border-b border-white/[0.06] shrink-0">
                <h2 className="text-base font-semibold text-white/80">
                  Project Details
                </h2>
                <button
                  onClick={handleClose}
                  className="flex items-center justify-center w-8 h-8 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-all duration-200"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="relative flex-1 overflow-y-auto px-6 py-5">
                {loading ? (
                  <ViewSkeleton />
                ) : project ? (
                  <div className="space-y-5">
                    {/* Title + Status */}
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-bold text-white/90">
                        {project.title}
                      </h3>
                      <span
                        className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border ${status.bg} ${status.color}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    {/* Author */}
                    <div className="flex items-center gap-2 text-sm text-white/40">
                      <User className="w-3.5 h-3.5" />
                      <span>
                        {project.student?.name || "Unknown"}{" "}
                        {project.student?.usn
                          ? `· ${project.student.usn}`
                          : ""}
                        {project.student?.department
                          ? ` · ${project.student.department}`
                          : ""}
                      </span>
                    </div>

                    <div className="h-px bg-white/[0.06]" />

                    {/* Description */}
                    {project.description && (
                      <div>
                        <p className="text-sm text-white/50 leading-relaxed whitespace-pre-wrap">
                          {project.description}
                        </p>
                      </div>
                    )}

                    {/* Tech Stack */}
                    {techStack.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-white/30 uppercase tracking-wider mb-2">
                          Tech Stack
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {techStack.map((tech, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-violet-500/10 text-violet-300 border border-violet-500/15"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tags */}
                    {tags.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-white/30 uppercase tracking-wider mb-2">
                          Tags
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {tags.map((tag, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/15"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Links */}
                    {(project.liveUrl || project.githubUrl) && (
                      <div className="flex flex-wrap gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/15 hover:bg-cyan-500/15 hover:border-cyan-500/25 transition-all duration-200"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            Live Demo
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-white/60 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-200"
                          >
                            <Github className="w-3.5 h-3.5" />
                            Source Code
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <Eye className="w-4 h-4 text-white/30" />
                        <div>
                          <p className="text-sm font-semibold text-white/70">
                            {project.views}
                          </p>
                          <p className="text-[10px] text-white/25">Views</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <Heart className="w-4 h-4 text-white/30" />
                        <div>
                          <p className="text-sm font-semibold text-white/70">
                            {project.likeCount}
                          </p>
                          <p className="text-[10px] text-white/25">Likes</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <MessageSquare className="w-4 h-4 text-white/30" />
                        <div>
                          <p className="text-sm font-semibold text-white/70">
                            {project.commentCount}
                          </p>
                          <p className="text-[10px] text-white/25">Comments</p>
                        </div>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-2 text-xs text-white/25">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        Created{" "}
                        {new Date(project.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          }
                        )}
                      </span>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-white/[0.06]" />

                    {/* Comments Section */}
                    <div>
                      <h4 className="text-sm font-semibold text-white/60 mb-4">
                        Comments ({project.comments?.length ?? 0})
                      </h4>

                      {/* Comment Input */}
                      <div className="flex items-start gap-3 mb-5">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-500/30 border border-white/[0.08] text-[10px] font-bold text-white/50 shrink-0">
                          <span>Y</span>
                        </div>
                        <div className="flex-1 flex items-start gap-2">
                          <input
                            type="text"
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSubmitComment();
                              }
                            }}
                            placeholder="Write a comment..."
                            className="flex-1 px-4 py-2.5 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
                          />
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleSubmitComment}
                            disabled={!commentText.trim() || submittingComment}
                            className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-lg shadow-violet-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity shrink-0"
                          >
                            {submittingComment ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Send className="w-4 h-4" />
                            )}
                          </motion.button>
                        </div>
                      </div>

                      {/* Comments List */}
                      <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                        {project.comments && project.comments.length > 0 ? (
                          project.comments.map((comment) => (
                            <CommentItem key={comment.id} comment={comment} />
                          ))
                        ) : (
                          <div className="text-center py-8">
                            <MessageSquare className="w-8 h-8 text-white/[0.08] mx-auto mb-2" />
                            <p className="text-sm text-white/25">
                              No comments yet. Be the first to share your
                              thoughts!
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-sm text-white/30">
                      Failed to load project details.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
