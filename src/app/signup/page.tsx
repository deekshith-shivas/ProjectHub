"use client";

import { useState, useMemo, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ChevronDown,
  Loader2,
  ArrowRight,
  CheckCircle2,
  X,
  User,
  Hash,
  Building2,
  GraduationCap,
  CalendarDays,
  ShieldCheck,
  Users,
  FolderKanban,
} from "lucide-react";

/* ─── Animated Background Shapes ─── */
function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ y: [-25, 35, -25], x: [-15, 10, -15] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[8%] left-[12%] w-[320px] h-[320px] bg-violet-500/20 rounded-full blur-[90px]"
      />
      <motion.div
        animate={{ y: [25, -20, 25], x: [10, -12, 10] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[10%] right-[8%] w-[260px] h-[260px] bg-cyan-500/18 rounded-full blur-[80px]"
      />
      <motion.div
        animate={{ y: [-20, 30, -20], x: [12, -8, 12] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[45%] left-[55%] w-[220px] h-[220px] bg-indigo-500/12 rounded-full blur-[70px]"
      />

      {/* Floating geometric shapes */}
      <motion.div
        animate={{ y: [-18, 18, -18], rotate: [0, 180, 360] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute top-[18%] right-[18%] w-14 h-14 rounded-xl border border-violet-500/20 rotate-45"
      />
      <motion.div
        animate={{ y: [12, -22, 12], rotate: [360, 180, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: "linear", delay: 1 }}
        className="absolute bottom-[25%] left-[18%] w-11 h-11 rounded-full border border-cyan-500/15"
      />
      <motion.div
        animate={{ y: [-12, 18, -12], x: [8, -12, 8], rotate: [0, 90, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute top-[65%] right-[25%] w-9 h-9 rounded-lg border border-indigo-500/15"
      />
      <motion.div
        animate={{ y: [20, -12, 20], rotate: [0, -180, -360] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear", delay: 2 }}
        className="absolute top-[30%] left-[45%] w-7 h-7 rounded-md bg-violet-500/10"
      />
      <motion.div
        animate={{ y: [-8, 15, -8], rotate: [45, 225, 45] }}
        transition={{ duration: 17, repeat: Infinity, ease: "linear", delay: 4 }}
        className="absolute bottom-[50%] right-[45%] w-6 h-6 rounded-sm border border-cyan-500/10"
      />

      {/* Grid dots pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  );
}

/* ─── Dropdown Select Component ─── */
function StyledSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  icon: React.ElementType;
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-white/40 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.12] transition-all duration-300 text-left"
        >
          <Icon className="w-4 h-4 text-white/20 shrink-0" />
          <span
            className={`flex-1 text-sm ${
              selected ? "text-white" : "text-white/20"
            }`}
          >
            {selected ? selected.label : placeholder}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-white/25 transition-transform duration-300 shrink-0 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        <AnimatePresence>
          {open && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 right-0 mt-2 z-50 rounded-xl border border-white/[0.08] bg-[#0f0f28]/95 backdrop-blur-xl shadow-xl shadow-black/30 overflow-hidden py-1"
              >
                {options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-white/[0.04] ${
                      value === opt.value ? "bg-white/[0.04]" : ""
                    }`}
                  >
                    <span
                      className={`text-sm ${
                        value === opt.value ? "text-white" : "text-white/50"
                      }`}
                    >
                      {opt.label}
                    </span>
                    {value === opt.value && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto" />
                    )}
                  </button>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── Password Strength Meter ─── */
function PasswordStrength({ password }: { password: string }) {
  const strength = useMemo(() => {
    if (!password) return { score: 0, label: "", color: "" };
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) return { score, label: "Weak", color: "bg-red-500" };
    if (score <= 2) return { score, label: "Fair", color: "bg-orange-500" };
    if (score <= 3) return { score, label: "Good", color: "bg-amber-500" };
    if (score <= 4)
      return { score, label: "Strong", color: "bg-emerald-500" };
    return { score, label: "Very Strong", color: "bg-emerald-400" };
  }, [password]);

  if (!password) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-2"
    >
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              level <= strength.score
                ? strength.color
                : "bg-white/[0.06]"
            }`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-white/25">Password strength</span>
        <span
          className={`text-[11px] font-medium ${
            strength.score <= 1
              ? "text-red-400"
              : strength.score <= 2
                ? "text-orange-400"
                : strength.score <= 3
                  ? "text-amber-400"
                  : "text-emerald-400"
          }`}
        >
          {strength.label}
        </span>
      </div>
    </motion.div>
  );
}

/* ─── Data Options ─── */
const departments = [
  { value: "cse", label: "Computer Science & Engineering (CSE)" },
  { value: "ece", label: "Electronics & Communication (ECE)" },
  { value: "eee", label: "Electrical & Electronics (EEE)" },
  { value: "mech", label: "Mechanical Engineering" },
  { value: "civil", label: "Civil Engineering" },
  { value: "other", label: "Others" },
];

const years = [
  { value: "1", label: "1st Year" },
  { value: "2", label: "2nd Year" },
  { value: "3", label: "3rd Year" },
  { value: "4", label: "4th Year" },
];

const highlights = [
  { icon: FolderKanban, text: "Organize & track all your projects" },
  { icon: Users, text: "Collaborate seamlessly with teams" },
  { icon: GraduationCap, text: "Get AI-powered project insights" },
  { icon: ShieldCheck, text: "Secure, institution-grade platform" },
];

/* ─── Main Signup Page ─── */
export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    usn: "",
    email: "",
    college: "",
    department: "",
    year: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
  };

  const passwordsMatch =
    formData.confirmPassword && formData.password === formData.confirmPassword;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!formData.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!formData.usn.trim()) {
      setError("Please enter your USN / Student ID.");
      return;
    }
    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!formData.college.trim()) {
      setError("Please enter your college name.");
      return;
    }
    if (!formData.department) {
      setError("Please select your department.");
      return;
    }
    if (!formData.year) {
      setError("Please select your year.");
      return;
    }
    if (!formData.password.trim()) {
      setError("Please enter a password.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (!formData.confirmPassword.trim()) {
      setError("Please confirm your password.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2200));

    setIsLoading(false);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      router.push("/dashboard");
    }, 2000);
  };

  return (
    <div className="relative min-h-screen flex bg-[#050510] overflow-hidden">
      {/* ═══════════ LEFT PANEL — Branding ═══════════ */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c20] via-[#0a0a1a] to-[#050510]" />

        {/* Animated elements */}
        <FloatingShapes />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col justify-center px-12 xl:px-20 py-16"
        >
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/30">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">
              Project<span className="gradient-text">Hub</span>
            </span>
          </div>

          {/* Tagline */}
          <h1 className="text-3xl xl:text-4xl font-bold text-white leading-tight mb-4 max-w-md">
            Register Your Academic{" "}
            <span className="gradient-text">Journey</span>
          </h1>

          {/* Description */}
          <p className="text-base text-white/40 leading-relaxed mb-10 max-w-md">
            Join ProjectHub to manage, submit, and track your college projects
            efficiently. Get started with smart collaboration tools and
            AI-powered insights designed for academic success.
          </p>

          {/* Feature highlights */}
          <div className="space-y-4 mb-10">
            {highlights.map((item, index) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.4 + index * 0.1,
                  ease: "easeOut",
                }}
                className="flex items-center gap-3"
              >
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                  <item.icon className="w-4 h-4 text-violet-400/70" />
                </div>
                <span className="text-sm text-white/50">{item.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="grid grid-cols-3 gap-4 max-w-sm"
          >
            {[
              { value: "50K+", label: "Students" },
              { value: "500+", label: "Colleges" },
              { value: "12K+", label: "Projects" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-lg font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-[11px] text-white/25 mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      </div>

      {/* ═══════════ RIGHT PANEL — Signup Form ═══════════ */}
      <div className="flex-1 flex items-center justify-center relative px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Subtle background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-600/5 rounded-full blur-[100px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative z-10 w-full max-w-[480px]"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-2.5 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/25">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Project<span className="gradient-text">Hub</span>
            </span>
          </div>

          {/* Glassmorphism card */}
          <div className="glass-strong rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-9 shadow-2xl shadow-black/20">
            {/* Header */}
            <div className="text-center mb-7">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                Create Student Account
              </h2>
              <p className="text-sm text-white/40">
                Fill in your academic details to get started
              </p>
            </div>

            {/* Role badge */}
            <div className="flex justify-center mb-7">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/15">
                <GraduationCap className="w-4 h-4 text-violet-400" />
                <span className="text-xs font-medium text-violet-300">
                  Student Registration
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Error / Success Messages */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20">
                      <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span className="text-sm text-red-300">{error}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence mode="wait">
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-sm text-emerald-300">
                        Account created successfully! Redirecting to your
                        student dashboard...
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ─── SECTION: Personal Details ─── */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-4 rounded-full bg-gradient-to-b from-violet-500 to-cyan-500" />
                  <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                    Personal Details
                  </h3>
                </div>
                <div className="space-y-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-[11px] font-medium text-white/35 uppercase tracking-wider"
                    >
                      Full Name
                    </label>
                    <div className="relative group">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-400 transition-colors" />
                      <input
                        id="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        placeholder="Enter your full name"
                        autoComplete="name"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:bg-white/[0.06] focus:border-violet-500/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                      />
                    </div>
                  </div>

                  {/* USN / Student ID */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="usn"
                      className="block text-[11px] font-medium text-white/35 uppercase tracking-wider"
                    >
                      USN / Student ID
                    </label>
                    <div className="relative group">
                      <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-400 transition-colors" />
                      <input
                        id="usn"
                        type="text"
                        value={formData.usn}
                        onChange={(e) => updateField("usn", e.target.value)}
                        placeholder="e.g., 1CR22CS001"
                        autoComplete="off"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:bg-white/[0.06] focus:border-violet-500/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)] font-mono tracking-wide"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="signupEmail"
                      className="block text-[11px] font-medium text-white/35 uppercase tracking-wider"
                    >
                      Email Address
                    </label>
                    <div className="relative group">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-400 transition-colors" />
                      <input
                        id="signupEmail"
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="you@university.edu"
                        autoComplete="email"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:bg-white/[0.06] focus:border-violet-500/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ─── SECTION: Academic Details ─── */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-4 rounded-full bg-gradient-to-b from-cyan-500 to-blue-500" />
                  <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                    Academic Details
                  </h3>
                </div>
                <div className="space-y-4">
                  {/* College Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="college"
                      className="block text-[11px] font-medium text-white/35 uppercase tracking-wider"
                    >
                      College Name
                    </label>
                    <div className="relative group">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-400 transition-colors" />
                      <input
                        id="college"
                        type="text"
                        value={formData.college}
                        onChange={(e) => updateField("college", e.target.value)}
                        placeholder="e.g., VTU, Bangalore"
                        autoComplete="organization"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:bg-white/[0.06] focus:border-violet-500/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                      />
                    </div>
                  </div>

                  {/* Department & Year — side by side on desktop */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <StyledSelect
                      label="Department"
                      value={formData.department}
                      onChange={(v) => updateField("department", v)}
                      options={departments}
                      placeholder="Select branch"
                      icon={GraduationCap}
                    />
                    <StyledSelect
                      label="Year"
                      value={formData.year}
                      onChange={(v) => updateField("year", v)}
                      options={years}
                      placeholder="Select year"
                      icon={CalendarDays}
                    />
                  </div>
                </div>
              </div>

              {/* ─── SECTION: Account Details ─── */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-4 rounded-full bg-gradient-to-b from-emerald-500 to-teal-500" />
                  <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                    Account Details
                  </h3>
                </div>
                <div className="space-y-4">
                  {/* Password */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="signupPassword"
                      className="block text-[11px] font-medium text-white/35 uppercase tracking-wider"
                    >
                      Password
                    </label>
                    <div className="relative group">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-400 transition-colors" />
                      <input
                        id="signupPassword"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => updateField("password", e.target.value)}
                        placeholder="Create a strong password"
                        autoComplete="new-password"
                        className="w-full pl-10 pr-12 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:bg-white/[0.06] focus:border-violet-500/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/50 transition-colors"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {/* Password strength indicator */}
                    <PasswordStrength password={formData.password} />
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="confirmPassword"
                      className="block text-[11px] font-medium text-white/35 uppercase tracking-wider"
                    >
                      Confirm Password
                    </label>
                    <div className="relative group">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-400 transition-colors" />
                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) =>
                          updateField("confirmPassword", e.target.value)
                        }
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                        className={`w-full pl-10 pr-12 py-2.5 rounded-xl bg-white/[0.04] border text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(139,92,246,0.1)] ${
                          formData.confirmPassword && !passwordsMatch
                            ? "border-red-500/40 focus:border-red-500/50"
                            : passwordsMatch
                              ? "border-emerald-500/40"
                              : "border-white/[0.08] focus:border-violet-500/40"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/50 transition-colors"
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {/* Match indicator */}
                    <AnimatePresence>
                      {formData.confirmPassword && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center gap-1.5"
                        >
                          {passwordsMatch ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-[11px] text-emerald-400/70">
                                Passwords match
                              </span>
                            </>
                          ) : (
                            <>
                              <X className="w-3.5 h-3.5 text-red-400" />
                              <span className="text-[11px] text-red-400/70">
                                Passwords do not match
                              </span>
                            </>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Terms agreement */}
              <label className="flex items-start gap-3 cursor-pointer group pt-1">
                <div className="relative mt-0.5">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="peer sr-only"
                  />
                  <div className="w-4 h-4 rounded border border-white/[0.12] bg-white/[0.03] peer-checked:bg-violet-500 peer-checked:border-violet-500 transition-all duration-300 flex items-center justify-center group-hover:border-white/20">
                    <svg
                      className="w-2.5 h-2.5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
                <span className="text-[12px] text-white/30 leading-relaxed group-hover:text-white/45 transition-colors">
                  I agree to the{" "}
                  <a
                    href="#"
                    className="text-violet-400/60 hover:text-violet-300 underline underline-offset-2 transition-colors"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-violet-400/60 hover:text-violet-300 underline underline-offset-2 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </span>
              </label>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading || isSuccess}
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="relative w-full py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 transition-shadow duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:shadow-violet-500/20 overflow-hidden group"
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <span className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Creating Account...
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Account Created!
                    </>
                  ) : (
                    <>
                      Create Student Account
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </span>
              </motion.button>
            </form>

            {/* Login link */}
            <p className="text-center text-sm text-white/30 mt-6">
              Already registered?{" "}
              <a
                href="/login"
                className="text-violet-400/70 hover:text-violet-300 font-medium transition-colors"
              >
                Login
              </a>
            </p>
          </div>

          {/* Back to home */}
          <div className="text-center mt-6">
            <a
              href="/"
              className="text-xs text-white/25 hover:text-white/40 transition-colors inline-flex items-center gap-1"
            >
              ← Back to home
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
