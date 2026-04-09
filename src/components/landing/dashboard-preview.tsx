"use client";

import { motion } from "framer-motion";
import { BarChart3, Users, FileText, Bell, TrendingUp, Calendar } from "lucide-react";

function MiniBarChart({ data, color = "from-violet-500 to-cyan-400" }: { data: number[]; color?: string }) {
  return (
    <div className="flex items-end gap-1 h-16">
      {data.map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.05, ease: "easeOut" }}
          className={`flex-1 rounded-sm bg-gradient-to-t ${color}`}
        />
      ))}
    </div>
  );
}

function MiniLineChart() {
  return (
    <svg viewBox="0 0 200 60" className="w-full h-16" fill="none">
      <motion.path
        d="M0,45 Q25,40 50,30 T100,20 T150,25 T200,10"
        stroke="url(#lineGrad)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const dashboards = [
  {
    title: "Admin Dashboard",
    subtitle: "Institutional Overview",
    icon: BarChart3,
    gradient: "from-violet-500 to-purple-600",
    stats: [
      { label: "Total Projects", value: "342" },
      { label: "Active Users", value: "2,847" },
      { label: "Completion Rate", value: "91%" },
    ],
    chart: [35, 55, 40, 70, 50, 80, 65, 90, 60, 75, 85, 95],
  },
  {
    title: "Faculty Dashboard",
    subtitle: "Review & Mentoring",
    icon: FileText,
    gradient: "from-cyan-500 to-blue-600",
    stats: [
      { label: "Pending Reviews", value: "18" },
      { label: "My Students", value: "56" },
      { label: "Avg. Feedback", value: "24h" },
    ],
    chart: [50, 30, 65, 45, 80, 55, 70, 40, 90, 60, 75, 85],
  },
  {
    title: "Student Dashboard",
    subtitle: "Project Hub",
    icon: Users,
    gradient: "from-emerald-500 to-teal-600",
    stats: [
      { label: "My Projects", value: "4" },
      { label: "Upcoming", value: "3" },
      { label: "Team Score", value: "A+" },
    ],
    chart: [40, 60, 50, 70, 80, 65, 75, 85, 55, 90, 70, 95],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function DashboardPreview() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-violet-600/8 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 mb-6">
            <span className="text-xs sm:text-sm font-medium text-violet-300">
              Live Dashboards
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 sm:mb-5">
            Tailored views for
            <br />
            <span className="gradient-text">every role</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-lg text-white/40 leading-relaxed">
            Each stakeholder gets a personalized dashboard with relevant metrics,
            analytics, and quick actions designed for their specific workflow.
          </p>
        </motion.div>

        {/* Dashboard cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {dashboards.map((dash) => (
            <motion.div
              key={dash.title}
              variants={itemVariants}
              className="group relative rounded-2xl glass-card overflow-hidden"
            >
              {/* Card header */}
              <div className="p-5 sm:p-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br ${dash.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  >
                    <dash.icon className="w-4.5 h-4.5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {dash.title}
                    </h3>
                    <p className="text-[11px] text-white/30">{dash.subtitle}</p>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-2">
                  {dash.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.04]"
                    >
                      <div className="text-sm font-bold text-white/80">
                        {stat.value}
                      </div>
                      <div className="text-[10px] text-white/25 mt-0.5">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart area */}
              <div className="p-5 sm:p-6 pt-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-medium text-white/40">
                    Activity Overview
                  </span>
                  <div className="flex items-center gap-1.5 text-[10px] text-white/25">
                    <Calendar className="w-3 h-3" />
                    Last 12 months
                  </div>
                </div>
                <MiniBarChart data={dash.chart} />
              </div>

              {/* Quick actions */}
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex gap-2">
                <div className="flex-1 py-2 text-center text-[11px] font-medium text-white/40 rounded-lg bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.06] hover:text-white/60 transition-colors cursor-pointer">
                  View Details
                </div>
                <div className="flex-1 py-2 text-center text-[11px] font-medium text-white/40 rounded-lg bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.06] hover:text-white/60 transition-colors cursor-pointer">
                  <span className="flex items-center justify-center gap-1">
                    <Bell className="w-3 h-3" />
                    Alerts
                  </span>
                </div>
              </div>

              {/* Hover glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${dash.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 sm:mt-14 glass-strong rounded-2xl p-4 sm:p-6 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {[
            { value: "500+", label: "Institutions", icon: BarChart3 },
            { value: "50K+", label: "Active Users", icon: Users },
            { value: "99.9%", label: "Uptime", icon: TrendingUp },
            { value: "<2s", label: "Avg. Load Time", icon: Bell },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/15">
                <stat.icon className="w-4 h-4 text-violet-400" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-white/30">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
