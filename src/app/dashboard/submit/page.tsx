"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud,
  ArrowLeft,
  ArrowRight,
  Save,
  Send,
  Loader2,
  FileText,
  Users,
  Link2,
  Plus,
  X,
  Briefcase,
  GraduationCap,
  Code2,
  BookOpen,
} from "lucide-react";

const steps = [
  { label: "Project Info", icon: FileText },
  { label: "Team Details", icon: Users },
  { label: "Resources", icon: Link2 },
];

const departments = ["BCA", "BSc CS", "BSc IT", "MCA", "BE CS", "BE IT", "MBA Tech", "Other"];
const semesters = ["1st Semester", "2nd Semester", "3rd Semester", "4th Semester", "5th Semester", "6th Semester", "7th Semester", "8th Semester"];
const categories = ["Web Application", "Mobile App", "AI/ML", "IoT", "Blockchain", "Data Science", "Cloud Computing", "Cybersecurity", "Game Development", "Other"];
const projectTypes = ["Individual", "Team", "Research", "Industry-Sponsored", "Hackathon"];

export default function SubmitProjectPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Step 1: Project Info
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStackInput, setTechStackInput] = useState("");
  const [techStack, setTechStack] = useState<string[]>([]);
  const [department, setDepartment] = useState("BCA");
  const [semester, setSemester] = useState("3rd Semester");
  const [category, setCategory] = useState("Web Application");
  const [facultyGuide, setFacultyGuide] = useState("");
  const [projectType, setProjectType] = useState("Individual");

  // Step 2: Team Details
  const [teamName, setTeamName] = useState("");
  const [teamLeader, setTeamLeader] = useState("");
  const [teamMembers, setTeamMembers] = useState<{ name: string; email: string }[]>([
    { name: "", email: "" },
  ]);

  // Step 3: Resources
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const addTechStack = useCallback(() => {
    const trimmed = techStackInput.trim();
    if (trimmed && !techStack.includes(trimmed)) {
      setTechStack((prev) => [...prev, trimmed]);
      setTechStackInput("");
    }
  }, [techStackInput, techStack]);

  const removeTechStack = useCallback((index: number) => {
    setTechStack((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const addTeamMember = useCallback(() => {
    setTeamMembers((prev) => [...prev, { name: "", email: "" }]);
  }, []);

  const removeTeamMember = useCallback((index: number) => {
    setTeamMembers((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const updateTeamMember = useCallback(
    (index: number, field: "name" | "email", value: string) => {
      setTeamMembers((prev) =>
        prev.map((m, i) => (i === index ? { ...m, [field]: value } : m))
      );
    },
    []
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const droppedFiles = Array.from(e.dataTransfer.files);
      setFiles((prev) => [...prev, ...droppedFiles]);
    },
    []
  );

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleSaveDraft = useCallback(async () => {
    if (!title.trim()) {
      setError("Project title is required");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description,
          techStack: JSON.stringify(techStack),
          githubUrl,
          liveUrl,
          tags: JSON.stringify([category]),
          status: "draft",
        }),
      });
      if (res.ok) {
        router.push("/dashboard/projects");
      } else {
        const data = await res.json();
        setError(data.error || "Failed to save draft");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setSaving(false);
    }
  }, [title, description, techStack, githubUrl, liveUrl, category, router]);

  const handleSubmit = useCallback(async () => {
    if (!title.trim()) {
      setError("Project title is required");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description,
          techStack: JSON.stringify(techStack),
          githubUrl,
          liveUrl,
          tags: JSON.stringify([category, projectType]),
          status: "submitted",
        }),
      });
      if (res.ok) {
        router.push("/dashboard/projects");
      } else {
        const data = await res.json();
        setError(data.error || "Failed to submit project");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }, [title, description, techStack, githubUrl, liveUrl, category, projectType, router]);

  const canProceed = () => {
    if (currentStep === 0) return title.trim().length > 0;
    return true;
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white">Submit Project</h1>
        <p className="text-sm text-white/40 mt-1">
          Fill in the details below to submit your project for review
        </p>
      </motion.div>

      {/* Step Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            return (
              <div key={step.label} className="flex items-center flex-1 last:flex-initial">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/25"
                        : isCompleted
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-white/[0.04] text-white/30 border border-white/[0.08]"
                    }`}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:block ${
                      isActive ? "text-violet-300" : isCompleted ? "text-emerald-400/80" : "text-white/30"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className="flex-1 mx-3">
                    <div
                      className={`h-px transition-colors duration-300 ${
                        isCompleted ? "bg-emerald-500/40" : "bg-white/[0.08]"
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Error Alert */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="rounded-xl p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form Steps */}
      <AnimatePresence mode="wait">
        {currentStep === 0 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl p-6 space-y-5"
          >
            <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
              <FileText className="w-5 h-5 text-violet-400" />
              Project Information
            </h2>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                Project Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Smart Campus Navigation System"
                className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your project, its purpose, features, and impact..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 resize-none"
              />
            </div>

            {/* Tech Stack */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                Tech Stack
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={techStackInput}
                  onChange={(e) => setTechStackInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTechStack();
                    }
                  }}
                  placeholder="Type a technology and press Enter"
                  className="flex-1 px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={addTechStack}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-white bg-violet-500/20 border border-violet-500/30 hover:bg-violet-500/30 transition-all"
                >
                  Add
                </button>
              </div>
              {techStack.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20"
                    >
                      <Code2 className="w-3 h-3" />
                      {tech}
                      <button onClick={() => removeTechStack(i)} className="hover:text-red-400 transition-colors">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Row: Department + Semester */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/60 mb-1.5">
                  Department
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 appearance-none"
                >
                  {departments.map((d) => (
                    <option key={d} value={d} className="bg-[#0a0a1a] text-white">
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/60 mb-1.5">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 appearance-none"
                >
                  {semesters.map((s) => (
                    <option key={s} value={s} className="bg-[#0a0a1a] text-white">
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row: Category + Project Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/60 mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 appearance-none"
                >
                  {categories.map((c) => (
                    <option key={c} value={c} className="bg-[#0a0a1a] text-white">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/60 mb-1.5">
                  Project Type
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white/80 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 appearance-none"
                >
                  {projectTypes.map((t) => (
                    <option key={t} value={t} className="bg-[#0a0a1a] text-white">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Faculty Guide */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                Faculty Guide
              </label>
              <input
                type="text"
                value={facultyGuide}
                onChange={(e) => setFacultyGuide(e.target.value)}
                placeholder="e.g., Dr. Priya Sharma"
                className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
              />
            </div>
          </motion.div>
        )}

        {currentStep === 1 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl p-6 space-y-5"
          >
            <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
              <Users className="w-5 h-5 text-violet-400" />
              Team Details
            </h2>

            {/* Team Name */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                Team Name
              </label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g., CodeCrafters"
                className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
              />
            </div>

            {/* Team Leader */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                Team Leader
              </label>
              <input
                type="text"
                value={teamLeader}
                onChange={(e) => setTeamLeader(e.target.value)}
                placeholder="e.g., Arjun Sharma"
                className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
              />
            </div>

            {/* Team Members */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-white/60">
                  Team Members
                </label>
                <button
                  type="button"
                  onClick={addTeamMember}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-violet-300 hover:text-violet-200 bg-violet-500/10 border border-violet-500/20 hover:bg-violet-500/15 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Member
                </button>
              </div>
              <div className="space-y-3">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-xs text-white/20 w-6 text-center shrink-0">
                      {index + 1}
                    </span>
                    <input
                      type="text"
                      value={member.name}
                      onChange={(e) => updateTeamMember(index, "name", e.target.value)}
                      placeholder="Name"
                      className="flex-1 px-3 py-2.5 rounded-lg text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 transition-all"
                    />
                    <input
                      type="email"
                      value={member.email}
                      onChange={(e) => updateTeamMember(index, "email", e.target.value)}
                      placeholder="Email"
                      className="flex-1 px-3 py-2.5 rounded-lg text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 transition-all"
                    />
                    {teamMembers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeTeamMember(index)}
                        className="flex items-center justify-center w-9 h-9 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl p-6 space-y-5"
          >
            <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
              <Link2 className="w-5 h-5 text-violet-400" />
              Resources & Links
            </h2>

            {/* GitHub URL */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/username/project"
                className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
              />
            </div>

            {/* Live Demo URL */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                Live Demo URL
              </label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://your-project.vercel.app"
                className="w-full px-4 py-3 rounded-xl text-sm text-white/80 placeholder:text-white/20 bg-white/[0.04] border border-white/[0.08] focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-violet-500/10 transition-all duration-200"
              />
            </div>

            {/* File Upload Zone */}
            <div>
              <label className="block text-sm font-medium text-white/60 mb-1.5">
                Upload Files
              </label>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
                  dragOver
                    ? "border-violet-500/50 bg-violet-500/[0.06]"
                    : "border-white/[0.1] bg-white/[0.02] hover:border-white/[0.2] hover:bg-white/[0.04]"
                }`}
              >
                <UploadCloud className="w-10 h-10 text-white/20 mx-auto mb-3" />
                <p className="text-sm text-white/40 mb-1">
                  Drag & drop files here, or{" "}
                  <label className="text-violet-400 hover:text-violet-300 cursor-pointer">
                    browse
                    <input
                      type="file"
                      multiple
                      onChange={(e) => {
                        const selectedFiles = Array.from(e.target.files || []);
                        setFiles((prev) => [...prev, ...selectedFiles]);
                      }}
                      className="hidden"
                    />
                  </label>
                </p>
                <p className="text-xs text-white/20">
                  PDF, DOCX, ZIP, PNG, JPG up to 10MB each
                </p>
              </div>

              {/* File List */}
              {files.length > 0 && (
                <div className="mt-3 space-y-2">
                  {files.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-4 h-4 text-violet-400 shrink-0" />
                        <span className="text-xs text-white/60 truncate">{file.name}</span>
                        <span className="text-[10px] text-white/25 shrink-0">
                          {(file.size / 1024).toFixed(1)} KB
                        </span>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="text-white/30 hover:text-red-400 transition-colors shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex items-center justify-between"
      >
        <div>
          {currentStep > 0 ? (
            <button
              onClick={() => setCurrentStep((prev) => prev - 1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:text-white/80 bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>
          ) : (
            <button
              onClick={handleSaveDraft}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:text-white/80 bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-200 disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              Save Draft
            </button>
          )}
        </div>

        {currentStep < steps.length - 1 ? (
          <button
            onClick={() => canProceed() && setCurrentStep((prev) => prev + 1)}
            disabled={!canProceed()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next Step
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={handleSaveDraft}
              disabled={saving || submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:text-white/80 bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-200 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              Save Draft
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow duration-300 disabled:opacity-50"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              Submit Project
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
