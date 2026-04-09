"use client";

import { useState, type FormEvent } from "react";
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
  Shield,
  Users,
  GraduationCap,
  CheckCircle2,
  X,
  BookOpen,
  BarChart3,
} from "lucide-react";

/* ─── Animated Background Shapes ─── */
function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large gradient orbs */}
      <motion.div
        animate={{ y: [-30, 30, -30], x: [-10, 10, -10] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-violet-500/20 rounded-full blur-[80px]"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [15, -15, 15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[15%] right-[5%] w-[250px] h-[250px] bg-cyan-500/20 rounded-full blur-[80px]"
      />
      <motion.div
        animate={{ y: [-15, 25, -15] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[50%] left-[50%] w-[200px] h-[200px] bg-indigo-500/15 rounded-full blur-[70px]"
      />

      {/* Floating geometric shapes */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[20%] right-[20%] w-16 h-16 rounded-xl border border-violet-500/20 rotate-45"
      />
      <motion.div
        animate={{ y: [15, -25, 15], rotate: [360, 180, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: 1 }}
        className="absolute bottom-[30%] left-[15%] w-12 h-12 rounded-full border border-cyan-500/15"
      />
      <motion.div
        animate={{ y: [-10, 20, -10], x: [10, -10, 10], rotate: [0, 90, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute top-[60%] right-[30%] w-10 h-10 rounded-lg border border-indigo-500/15"
      />
      <motion.div
        animate={{ y: [25, -15, 25], rotate: [0, -180, -360] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear", delay: 2 }}
        className="absolute top-[35%] left-[40%] w-8 h-8 rounded-md bg-violet-500/10"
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

/* ─── Role Options ─── */
const roles = [
  {
    value: "student",
    label: "Student",
    icon: GraduationCap,
    description: "Access your projects and team spaces",
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
  },
  {
    value: "faculty",
    label: "Faculty",
    icon: BookOpen,
    description: "Review submissions and mentor students",
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
  },
  {
    value: "admin",
    label: "Admin",
    icon: Shield,
    description: "Manage institutions and oversee operations",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
];

/* ─── Feature highlights for left panel ─── */
const highlights = [
  { icon: Users, text: "Real-time team collaboration" },
  { icon: BarChart3, text: "AI-powered project insights" },
  { icon: CheckCircle2, text: "Secure & compliant platform" },
];

/* ─── Main Login Page ─── */
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [selectedRole, setSelectedRole] = useState("student");
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const currentRole = roles.find((r) => r.value === selectedRole)!;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Demo: accept any valid input
    setIsLoading(false);
    setIsSuccess(true);

    // Reset after showing success
    setTimeout(() => {
      setIsSuccess(false);
      // In production, navigate to the role-based dashboard
      // router.push(`/dashboard/${selectedRole}`);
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
            Manage Academic Projects{" "}
            <span className="gradient-text">Smarter</span>
          </h1>

          {/* Description */}
          <p className="text-base text-white/40 leading-relaxed mb-10 max-w-md">
            A unified platform for students, faculty, and administrators to
            collaborate and track projects efficiently. Streamline your entire
            academic project lifecycle with AI-powered insights.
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

          {/* Trust badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center gap-4"
          >
            <div className="flex -space-x-2">
              {["SC", "MR", "JO", "AL"].map((initials, i) => (
                <div
                  key={initials}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/60 to-cyan-500/60 border-2 border-[#0a0a1a] flex items-center justify-center"
                  style={{ zIndex: 4 - i }}
                >
                  <span className="text-[9px] font-bold text-white/80">
                    {initials}
                  </span>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-medium text-white/50">
                Trusted by <span className="text-white/70">2,847+</span> users
              </p>
              <div className="flex items-center gap-0.5 mt-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg
                    key={s}
                    className="w-3 h-3 fill-amber-400 text-amber-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-[10px] text-white/30 ml-1">4.9/5</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      </div>

      {/* ═══════════ RIGHT PANEL — Login Form ═══════════ */}
      <div className="flex-1 flex items-center justify-center relative px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Subtle background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[120px] -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-600/5 rounded-full blur-[100px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative z-10 w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-2.5 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/25">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Project<span className="gradient-text">Hub</span>
            </span>
          </div>

          {/* Glassmorphism card */}
          <div className="glass-strong rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/20">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Welcome back
              </h2>
              <p className="text-sm text-white/40">
                Sign in to your account to continue
              </p>
            </div>

            {/* Role Selector Dropdown */}
            <div className="relative mb-6">
              <label className="block text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
                Sign in as
              </label>
              <button
                type="button"
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 ${currentRole.bgColor} ${currentRole.borderColor} hover:border-opacity-60`}
              >
                <currentRole.icon className={`w-4.5 h-4.5 ${currentRole.color}`} />
                <div className="flex-1 text-left">
                  <div className="text-sm font-medium text-white">
                    {currentRole.label}
                  </div>
                  <div className="text-[11px] text-white/30">
                    {currentRole.description}
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-white/30 transition-transform duration-300 ${
                    roleDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown */}
              <AnimatePresence>
                {roleDropdownOpen && (
                  <>
                    {/* Backdrop */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setRoleDropdownOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 right-0 mt-2 z-50 rounded-xl border border-white/[0.08] bg-[#0f0f28]/95 backdrop-blur-xl shadow-xl shadow-black/30 overflow-hidden"
                    >
                      {roles.map((role) => (
                        <button
                          key={role.value}
                          type="button"
                          onClick={() => {
                            setSelectedRole(role.value);
                            setRoleDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-3 transition-colors hover:bg-white/[0.04] ${
                            selectedRole === role.value ? "bg-white/[0.04]" : ""
                          }`}
                        >
                          <role.icon
                            className={`w-4.5 h-4.5 ${
                              selectedRole === role.value
                                ? role.color
                                : "text-white/30"
                            }`}
                          />
                          <div className="flex-1 text-left">
                            <div className="text-sm font-medium text-white">
                              {role.label}
                            </div>
                            <div className="text-[11px] text-white/30">
                              {role.description}
                            </div>
                          </div>
                          {selectedRole === role.value && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Error message */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20">
                      <X className="w-4 h-4 text-red-400 shrink-0" />
                      <span className="text-sm text-red-300">{error}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Success message */}
              <AnimatePresence mode="wait">
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-sm text-emerald-300">
                        Login successful! Redirecting to your{" "}
                        {currentRole.label} dashboard...
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email Field */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-white/40 uppercase tracking-wider"
                >
                  Email
                </label>
                <div className="relative group">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-400 transition-colors" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="you@university.edu"
                    autoComplete="email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:bg-white/[0.06] focus:border-violet-500/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-medium text-white/40 uppercase tracking-wider"
                >
                  Password
                </label>
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-violet-400 transition-colors" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full pl-10 pr-12 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-white placeholder:text-white/20 outline-none transition-all duration-300 focus:bg-white/[0.06] focus:border-violet-500/40 focus:shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/50 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me + Forgot password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="peer sr-only"
                    />
                    <div className="w-4.5 h-4.5 rounded-md border border-white/[0.12] bg-white/[0.03] peer-checked:bg-violet-500 peer-checked:border-violet-500 transition-all duration-300 flex items-center justify-center group-hover:border-white/20">
                      {rememberMe && (
                        <motion.svg
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.15, type: "spring" }}
                          className="w-3 h-3 text-white"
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
                        </motion.svg>
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-white/35 group-hover:text-white/50 transition-colors">
                    Remember me
                  </span>
                </label>

                <a
                  href="#"
                  className="text-xs text-violet-400/60 hover:text-violet-300 transition-colors"
                >
                  Forgot password?
                </a>
              </div>

              {/* Login Button */}
              <motion.button
                type="submit"
                disabled={isLoading || isSuccess}
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="relative w-full py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 transition-shadow duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:shadow-violet-500/20 overflow-hidden group"
              >
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <span className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Signing in...
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Redirecting...
                    </>
                  ) : (
                    <>
                      Login
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </span>
              </motion.button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-px bg-white/[0.06]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-[#141432] text-white/20">
                  or continue with
                </span>
              </div>
            </div>

            {/* Social login buttons */}
            <div className="grid grid-cols-2 gap-3">
              {["Google", "Microsoft"].map((provider) => (
                <button
                  key={provider}
                  type="button"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm font-medium text-white/40 hover:bg-white/[0.06] hover:text-white/60 hover:border-white/10 transition-all duration-300"
                >
                  {provider === "Google" ? (
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zM24 11.4H12.6V0H24v11.4z" />
                    </svg>
                  )}
                  {provider}
                </button>
              ))}
            </div>

            {/* Sign up link */}
            <p className="text-center text-sm text-white/30 mt-6">
              Don&apos;t have an account?{" "}
              <a
                href="/signup"
                className="text-violet-400/70 hover:text-violet-300 font-medium transition-colors"
              >
                Sign up
              </a>
            </p>
          </div>

          {/* Back to home (mobile) */}
          <div className="lg:hidden text-center mt-6">
            <a
              href="/"
              className="text-xs text-white/25 hover:text-white/40 transition-colors"
            >
              ← Back to home
            </a>
          </div>

          {/* Back to home (desktop) */}
          <div className="hidden lg:block text-center mt-6">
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
