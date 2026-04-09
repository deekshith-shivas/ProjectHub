"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight, BarChart3, Users, CheckCircle2, TrendingUp } from "lucide-react";

function DashboardMockup() {
  return (
    <div className="relative w-full max-w-5xl mx-auto">
      {/* Glow behind */}
      <div className="absolute -inset-10 bg-gradient-to-r from-violet-600/20 via-cyan-500/15 to-violet-600/20 rounded-3xl blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        className="relative glass-strong rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-2xl shadow-violet-500/10"
      >
        {/* Top bar */}
        <div className="flex items-center gap-2 mb-4 px-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <div className="w-3 h-3 rounded-full bg-green-400/80" />
          </div>
          <div className="flex-1 mx-4">
            <div className="h-6 rounded-lg bg-white/5 flex items-center px-3">
              <span className="text-[11px] text-white/30 font-mono">
                app.projecthub.io/dashboard
              </span>
            </div>
          </div>
        </div>

        {/* Dashboard content */}
        <div className="grid grid-cols-12 gap-3 sm:gap-4">
          {/* Sidebar */}
          <div className="col-span-3 hidden sm:block space-y-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-violet-500/15 text-violet-300">
              <BarChart3 className="w-4 h-4" />
              <span className="text-xs font-medium">Dashboard</span>
            </div>
            {["Projects", "Teams", "Reviews", "Analytics", "Settings"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/30 hover:text-white/50 transition-colors"
                >
                  <div className="w-4 h-4 rounded bg-white/10" />
                  <span className="text-xs">{item}</span>
                </div>
              )
            )}
          </div>

          {/* Main area */}
          <div className="col-span-12 sm:col-span-9 space-y-3 sm:space-y-4">
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { label: "Active Projects", value: "128", change: "+12%", icon: CheckCircle2, color: "text-emerald-400" },
                { label: "Team Members", value: "1,247", change: "+5%", icon: Users, color: "text-cyan-400" },
                { label: "Completion Rate", value: "94%", change: "+3%", icon: TrendingUp, color: "text-violet-400" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/20 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    <span className="text-[10px] font-medium text-emerald-400/80">
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-lg sm:text-2xl font-bold text-white/90">
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-xs text-white/30 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Chart area */}
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-white/60">
                  Project Activity
                </span>
                <div className="flex gap-2">
                  {["Week", "Month", "Year"].map((tab, i) => (
                    <span
                      key={tab}
                      className={`text-[10px] px-2 py-1 rounded-md ${
                        i === 1
                          ? "bg-violet-500/20 text-violet-300"
                          : "text-white/30"
                      }`}
                    >
                      {tab}
                    </span>
                  ))}
                </div>
              </div>
              {/* Chart bars */}
              <div className="flex items-end gap-1.5 h-24 sm:h-32">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map(
                  (h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{
                        duration: 0.8,
                        delay: 0.8 + i * 0.05,
                        ease: "easeOut",
                      }}
                      className="flex-1 rounded-sm bg-gradient-to-t from-violet-500/60 to-cyan-400/40"
                    />
                  )
                )}
              </div>
            </div>

            {/* Recent projects */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {[
                { name: "ML Research Paper", team: "CS Dept.", progress: 85, status: "In Review" },
                { name: "IoT Smart Campus", team: "ECE Dept.", progress: 62, status: "Active" },
              ].map((project) => (
                <div
                  key={project.name}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-white/70">
                      {project.name}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        project.status === "In Review"
                          ? "bg-amber-500/15 text-amber-400"
                          : "bg-emerald-500/15 text-emerald-400"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-white/30 mb-2">
                    <span>{project.team}</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1.2, delay: 1.2, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 mesh-gradient" />

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse-glow [animation-delay:1.5s]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[150px]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-10 sm:mb-14">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 mb-6 sm:mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
            </span>
            <span className="text-xs sm:text-sm font-medium text-violet-300">
              AI-Powered Project Management
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] mb-5 sm:mb-6"
          >
            <span className="text-white">Build, Manage, and</span>
            <br />
            <span className="gradient-text">Showcase Academic</span>
            <br />
            <span className="text-white">Projects</span>
            <span className="gradient-text"> —</span>
            <br className="hidden sm:block" />
            <span className="text-white"> All in One Place</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-white/50 leading-relaxed mb-8 sm:mb-10"
          >
            ProjectHub simplifies collaboration between students and faculty using
            smart workflows and AI-powered insights. Streamline your entire
            academic project lifecycle.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <a
              href="/signup"
              className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 shadow-xl shadow-violet-500/25 transition-all hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98]"
            >
              Start for Free
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-medium text-white/70 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:text-white hover:border-white/20 transition-all"
            >
              <Play className="w-4 h-4 text-violet-400" />
              Explore Demo
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-xs text-white/25"
          >
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-emerald-400/60" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Free for students
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-emerald-400/60" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-emerald-400/60" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              SOC 2 Compliant
            </div>
          </motion.div>
        </div>

        {/* Dashboard Mockup */}
        <DashboardMockup />
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050510] to-transparent" />
    </section>
  );
}
