"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Loader2,
  Sparkles,
  Globe,
  Github,
  Tag,
  Layers,
  FileText,
} from "lucide-react";

/* ─── Types ─── */
interface ProjectData {
  id?: string;
  title: string;
  description: string;
  techStack: string;
  liveUrl: string;
  githubUrl: string;
  tags: string;
  status: string;
}

interface ProjectFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  project?: ProjectData | null;
  onSaved: () => void;
}

/* ─── Form Field Component ─── */
function FormField({
  label,
  icon: Icon,
  required,
  children,
}: {
  label: string;
  icon: React.ElementType;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-xs font-medium text-white/50 uppercase tracking-wider">
        <Icon className="w-3.5 h-3.5 text-violet-400/60" />
        {label}
        {required && <span className="text-red-400/60">*</span>}
      </label>
      {children}
    </div>
  );
}

/* ─── Input Styles ─── */
const inputBase =
  "w-full px-4 py-2.5 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200";

/* ─── Project Form Modal ─── */
export function ProjectFormModal({
  isOpen,
  onClose,
  project,
  onSaved,
}: ProjectFormModalProps) {
  const isEditing = !!project?.id;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<ProjectData>({
    title: "",
    description: "",
    techStack: "",
    liveUrl: "",
    githubUrl: "",
    tags: "",
    status: "draft",
  });

  // Pre-fill form when editing
  useEffect(() => {
    if (isOpen) {
      if (project) {
        // techStack and tags come as JSON strings, parse for display
        let techDisplay = "";
        let tagsDisplay = "";
        try {
          const parsed = JSON.parse(project.techStack || "[]");
          techDisplay = parsed.join(", ");
        } catch {
          techDisplay = project.techStack || "";
        }
        try {
          const parsed = JSON.parse(project.tags || "[]");
          tagsDisplay = parsed.join(", ");
        } catch {
          tagsDisplay = project.tags || "";
        }
        setForm({
          id: project.id,
          title: project.title,
          description: project.description,
          techStack: techDisplay,
          liveUrl: project.liveUrl,
          githubUrl: project.githubUrl,
          tags: tagsDisplay,
          status: project.status,
        });
      } else {
        setForm({
          title: "",
          description: "",
          techStack: "",
          liveUrl: "",
          githubUrl: "",
          tags: "",
          status: "draft",
        });
      }
      setError("");
    }
  }, [isOpen, project]);

  const updateField = useCallback(
    (field: keyof ProjectData, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
      if (error) setError("");
    },
    [error]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const techArray = form.techStack
        ? JSON.stringify(
            form.techStack
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          )
        : "[]";
      const tagsArray = form.tags
        ? JSON.stringify(
            form.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          )
        : "[]";

      const body = {
        title: form.title.trim(),
        description: form.description.trim(),
        techStack: techArray,
        liveUrl: form.liveUrl.trim(),
        githubUrl: form.githubUrl.trim(),
        tags: tagsArray,
        status: form.status,
      };

      const url = isEditing ? `/api/projects/${project.id}` : "/api/projects";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error || "Something went wrong. Please try again.");
        return;
      }

      onSaved();
      onClose();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
            onClick={onClose}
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
              className="relative w-full max-w-lg glass-strong rounded-2xl overflow-hidden max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Glow effects */}
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-violet-500/[0.06] blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-cyan-500/[0.04] blur-3xl pointer-events-none" />

              {/* Header */}
              <div className="relative flex items-center justify-between px-6 py-5 border-b border-white/[0.06] shrink-0">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/20">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-white/90">
                      {isEditing ? "Edit Project" : "New Project"}
                    </h2>
                    <p className="text-[11px] text-white/30 mt-0.5">
                      {isEditing
                        ? "Update your project details"
                        : "Share your work with the community"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="flex items-center justify-center w-8 h-8 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-all duration-200"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form Body */}
              <form
                onSubmit={handleSubmit}
                className="relative flex-1 overflow-y-auto px-6 py-5 space-y-5"
              >
                {/* Error Alert */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-300"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Title */}
                <FormField label="Title" icon={FileText} required>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    placeholder="e.g., Cloud-based Collaboration Portal"
                    className={inputBase}
                    autoFocus
                  />
                </FormField>

                {/* Description */}
                <FormField label="Description" icon={FileText}>
                  <textarea
                    value={form.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    placeholder="Describe your project, what problem it solves, and how it works..."
                    rows={3}
                    className={`${inputBase} resize-none`}
                  />
                </FormField>

                {/* Tech Stack */}
                <FormField label="Tech Stack" icon={Layers}>
                  <input
                    type="text"
                    value={form.techStack}
                    onChange={(e) => updateField("techStack", e.target.value)}
                    placeholder="React, Node.js, TensorFlow (comma-separated)"
                    className={inputBase}
                  />
                  {/* Preview pills */}
                  {form.techStack && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {form.techStack
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean)
                        .map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded-lg text-[11px] font-medium bg-violet-500/10 text-violet-300 border border-violet-500/15"
                          >
                            {tech}
                          </span>
                        ))}
                    </div>
                  )}
                </FormField>

                {/* URLs row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Live URL" icon={Globe}>
                    <input
                      type="url"
                      value={form.liveUrl}
                      onChange={(e) => updateField("liveUrl", e.target.value)}
                      placeholder="https://myproject.vercel.app"
                      className={inputBase}
                    />
                  </FormField>
                  <FormField label="GitHub URL" icon={Github}>
                    <input
                      type="url"
                      value={form.githubUrl}
                      onChange={(e) => updateField("githubUrl", e.target.value)}
                      placeholder="https://github.com/user/repo"
                      className={inputBase}
                    />
                  </FormField>
                </div>

                {/* Tags */}
                <FormField label="Tags" icon={Tag}>
                  <input
                    type="text"
                    value={form.tags}
                    onChange={(e) => updateField("tags", e.target.value)}
                    placeholder="web, AI, ML, mobile (comma-separated)"
                    className={inputBase}
                  />
                  {form.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {form.tags
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean)
                        .map((tag, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded-lg text-[11px] font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/15"
                          >
                            #{tag}
                          </span>
                        ))}
                    </div>
                  )}
                </FormField>

                {/* Status */}
                <FormField label="Status" icon={Layers}>
                  <select
                    value={form.status}
                    onChange={(e) => updateField("status", e.target.value)}
                    className={`${inputBase} appearance-none cursor-pointer`}
                  >
                    <option value="draft" className="bg-[#0a0a1a] text-white">
                      Draft
                    </option>
                    <option
                      value="submitted"
                      className="bg-[#0a0a1a] text-white"
                    >
                      Submitted
                    </option>
                  </select>
                </FormField>
              </form>

              {/* Footer */}
              <div className="relative flex items-center gap-3 justify-end px-6 py-4 border-t border-white/[0.06] shrink-0">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white/70 hover:bg-white/[0.04] border border-white/[0.06] hover:border-white/[0.1] transition-all duration-200"
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit as unknown as () => void}
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {isEditing
                    ? loading
                      ? "Saving..."
                      : "Save Changes"
                    : loading
                      ? "Creating..."
                      : "Create Project"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
