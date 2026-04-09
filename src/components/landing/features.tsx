"use client";

import { motion } from "framer-motion";
import {
  Kanban,
  Users,
  MessageSquare,
  BrainCircuit,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Kanban,
    title: "Smart Project Tracking",
    description:
      "Track every milestone, deadline, and deliverable with intelligent Kanban boards and timeline views that adapt to your workflow. Get automated reminders and real-time status updates across all your academic projects.",
    gradient: "from-violet-500 to-purple-600",
    glow: "group-hover:shadow-violet-500/25",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Work together seamlessly with built-in file sharing, real-time editing, and threaded discussions. Assign roles, manage workloads, and keep everyone aligned with shared project spaces designed for academic teams.",
    gradient: "from-cyan-500 to-blue-600",
    glow: "group-hover:shadow-cyan-500/25",
  },
  {
    icon: MessageSquare,
    title: "Faculty Review System",
    description:
      "Streamline the review process with structured feedback forms, annotation tools, and version comparison. Faculty can review, comment, and approve submissions all within a unified, intuitive interface.",
    gradient: "from-amber-500 to-orange-600",
    glow: "group-hover:shadow-amber-500/25",
  },
  {
    icon: BrainCircuit,
    title: "AI Insights & Recommendations",
    description:
      "Leverage AI-powered analytics to identify at-risk projects, suggest optimal team compositions, and generate progress summaries. Get actionable recommendations that help improve project outcomes automatically.",
    gradient: "from-pink-500 to-rose-600",
    glow: "group-hover:shadow-pink-500/25",
  },
  {
    icon: LayoutDashboard,
    title: "Real-time Dashboard",
    description:
      "Monitor project health, team performance, and institutional metrics with customizable dashboards featuring live data visualization, exportable reports, and executive overview panels for administrators.",
    gradient: "from-emerald-500 to-teal-600",
    glow: "group-hover:shadow-emerald-500/25",
  },
  {
    icon: ShieldCheck,
    title: "Secure Role-Based Access",
    description:
      "Protect sensitive academic data with enterprise-grade security. Granular permission controls ensure students, faculty, and administrators only access what they need with full audit trails.",
    gradient: "from-indigo-500 to-violet-600",
    glow: "group-hover:shadow-indigo-500/25",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 mesh-gradient opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/10 mb-6">
            <span className="text-xs sm:text-sm font-medium text-cyan-300">
              Powerful Features
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 sm:mb-5">
            Everything you need to
            <br />
            <span className="gradient-text">manage academic projects</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-lg text-white/40 leading-relaxed">
            A comprehensive suite of tools designed for the unique needs of
            academic institutions, from project creation to final review.
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={`group relative rounded-2xl p-6 sm:p-8 glass-card ${feature.glow} transition-shadow duration-500`}
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-base sm:text-lg font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover glow effect */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
