"use client";

import { motion } from "framer-motion";
import { FileEdit, MessageCircle, Eye, ArrowDown } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: FileEdit,
    title: "Students Create & Submit Projects",
    description:
      "Students can easily create project proposals, form teams, upload deliverables, and track their progress through intuitive dashboards. The platform supports multiple project types including research papers, capstone projects, and team assignments with flexible submission workflows.",
    color: "violet",
    gradient: "from-violet-500 to-purple-600",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
    iconColor: "text-violet-400",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Faculty Review & Provide Feedback",
    description:
      "Faculty members receive organized submission queues with all relevant context. They can annotate documents, provide structured feedback using rubrics, conduct peer reviews, and approve milestones — all while the AI suggests areas needing attention and tracks response times.",
    color: "cyan",
    gradient: "from-cyan-500 to-blue-600",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    iconColor: "text-cyan-400",
  },
  {
    number: "03",
    icon: Eye,
    title: "Admin Monitors & Manages Everything",
    description:
      "Administrators get a bird's-eye view of all projects, departments, and institutional metrics. Real-time dashboards surface insights about project health, resource allocation, and compliance. Automated reporting saves hours of manual work every week.",
    color: "emerald",
    gradient: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    iconColor: "text-emerald-400",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/5 rounded-full blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 mb-6">
            <span className="text-xs sm:text-sm font-medium text-emerald-300">
              How It Works
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 sm:mb-5">
            Three simple steps to
            <br />
            <span className="gradient-text">academic excellence</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-lg text-white/40 leading-relaxed">
            A streamlined workflow that connects students, faculty, and
            administrators in one seamless platform.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                className="relative"
              >
                <div
                  className={`relative rounded-2xl p-6 sm:p-8 glass-card group`}
                >
                  {/* Step number */}
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${step.bgColor} ${step.borderColor} border`}
                    >
                      <span className={`text-sm font-bold ${step.iconColor}`}>
                        {step.number}
                      </span>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
                  </div>

                  {/* Icon */}
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${step.gradient} mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  >
                    <step.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow between steps (mobile) */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-4 lg:hidden">
                    <ArrowDown className="w-5 h-5 text-white/15" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
