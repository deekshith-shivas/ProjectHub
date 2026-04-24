"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Heart, MessageCircle } from "lucide-react";

const projects = [
  {
    title: "AI-Powered Academic Assistant",
    author: "Rahul S.",
    dept: "BCA Dept.",
    tags: ["Next.js", "OpenAI", "Prisma"],
    accent: "bg-blue-600",
    stats: { stars: 12, comments: 4 }
  },
  {
    title: "Secure E-Voting Blockchain",
    author: "Priya M.",
    dept: "Computer Science",
    tags: ["Solidity", "React", "Ether.js"],
    accent: "bg-cyan-500",
    stats: { stars: 24, comments: 8 }
  },
  {
    title: "EcoTrack Environmental SaaS",
    author: "Amit K.",
    dept: "IT Studies",
    tags: ["Tailwind", "Firebase", "Node.js"],
    accent: "bg-emerald-500",
    stats: { stars: 18, comments: 6 }
  }
];

export function ExploreProjects() {
  return (
    <section id="explore" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
            >
              Explore Exceptional <br />
              <span className="text-blue-600">Student Innovation</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-600 font-medium leading-relaxed"
            >
              Discover top-tier academic projects across various departments, 
              verified by our institutional review process.
            </motion.p>
          </div>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-8 py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-all shadow-sm"
          >
            Browse All Projects
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`h-2 ${project.accent}`} />
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    {project.dept}
                  </span>
                  <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                      <Github className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-6 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold font-mono border border-slate-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                      {project.author[0]}
                    </div>
                    <span className="text-sm font-bold text-slate-700">{project.author}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-slate-400 font-bold text-xs leading-none">
                       <Heart className="w-4 h-4" /> {project.stats.stars}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 font-bold text-xs leading-none">
                       <MessageCircle className="w-4 h-4" /> {project.stats.comments}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
