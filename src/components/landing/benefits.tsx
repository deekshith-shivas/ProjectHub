"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Layers,
  UserCheck,
  Server,
} from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Save Hours Every Week",
    description:
      "Faculty spend up to 30% of their time on administrative project management tasks. ProjectHub automates status tracking, notification workflows, deadline management, and report generation — giving educators back precious hours to focus on what matters most: mentoring students and advancing research. Our users report saving an average of 8 hours per week on project coordination alone.",
    gradient: "from-violet-500 to-purple-600",
    stat: "8hrs",
    statLabel: "saved per week",
  },
  {
    icon: Layers,
    title: "Organized Project Lifecycle",
    description:
      "From initial proposal to final submission, every stage of the academic project lifecycle is meticulously structured within ProjectHub. Students follow guided templates, milestones are automatically tracked, dependencies are visualized, and nothing falls through the cracks. The result is a consistent, professional project management experience across every department and program.",
    gradient: "from-cyan-500 to-blue-600",
    stat: "94%",
    statLabel: "on-time delivery",
  },
  {
    icon: UserCheck,
    title: "Better Collaboration",
    description:
      "Break down silos between departments, teams, and individuals. ProjectHub provides shared workspaces with real-time document editing, integrated messaging, file versioning, and smart notification systems that keep everyone in sync without overwhelming them. Cross-functional projects that once required endless email threads now flow seamlessly through centralized channels.",
    gradient: "from-emerald-500 to-teal-600",
    stat: "3x",
    statLabel: "more engagement",
  },
  {
    icon: Server,
    title: "One Centralized System",
    description:
      "Replace scattered spreadsheets, email chains, and disconnected tools with a single source of truth. Every project document, feedback thread, grade record, and analytics report lives in one secure, searchable platform. IT departments appreciate the simplified infrastructure, while administrators gain unprecedented visibility into institutional performance and compliance metrics.",
    gradient: "from-amber-500 to-orange-600",
    stat: "1",
    statLabel: "unified platform",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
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

export default function Benefits() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 mb-6">
            <span className="text-xs sm:text-sm font-medium text-amber-300">
              Why ProjectHub
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 sm:mb-5">
            Built for impact,
            <br />
            <span className="gradient-text">designed for academia</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-lg text-white/40 leading-relaxed">
            Every feature is crafted to address the real challenges faced by
            academic institutions, from classroom projects to university-wide
            research initiatives.
          </p>
        </motion.div>

        {/* Benefits */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={itemVariants}
              className="group relative rounded-2xl p-6 sm:p-8 glass-card"
            >
              <div className="flex items-start gap-4 sm:gap-5">
                {/* Icon + stat */}
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  >
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold gradient-text">
                      {benefit.stat}
                    </div>
                    <div className="text-[10px] text-white/25">
                      {benefit.statLabel}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
