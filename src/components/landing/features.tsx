"use client";

import { motion } from "framer-motion";
import { 
  FolderLock, 
  Users2, 
  ClipboardCheck, 
  Sparkles, 
  BarChart4, 
  BellRing, 
  GitBranch, 
  LineChart 
} from "lucide-react";

const features = [
  {
    icon: FolderLock,
    title: "Project Management",
    desc: "Centralized workspace to organize, categorize, and store all your academic submissions."
  },
  {
    icon: Users2,
    title: "Team Collaboration",
    desc: "Seamlessly work with peers and faculty on multi-student research projects."
  },
  {
    icon: ClipboardCheck,
    title: "Faculty Review",
    desc: "Submit work directly to assigned supervisors for expert feedback and evaluation."
  },
  {
    icon: Sparkles,
    title: "AI Suggestions",
    desc: "Receive smart, automated feedback on project structure and content using advanced AI."
  },
  {
    icon: BarChart4,
    title: "Analytics",
    desc: "Track student performance, departmental stats, and institutional growth in real-time."
  },
  {
    icon: BellRing,
    title: "Real-time Notifications",
    desc: "Get instant updates on submission approvals, feedback, and approaching deadlines."
  },
  {
    icon: GitBranch,
    title: "Version Control",
    desc: "Keep a full history of your project iterations and snapshots to rollback anytime."
  },
  {
    icon: LineChart,
    title: "Progress Tracking",
    desc: "Visual representation of your academic journey and project development timeline."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Powerful Features for <br />
            <span className="text-blue-600">Academic Excellence</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 font-medium leading-relaxed"
          >
            ProjectHub provides all the tools you need to streamline project workflows, 
            enhance reviews, and keep everyone on the same page.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group p-8 rounded-[32px] bg-slate-50 border border-slate-100 hover:bg-white hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-600/10 hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-blue-600/20">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
