"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Star, TrendingUp } from "lucide-react";

const solutions = [
  {
    tag: "Efficiency",
    title: "Accelerated Project Lifecycle",
    desc: "Reduce administrative friction by 60% with automated validation and structured submission pipelines.",
    points: ["Automated USN Validation", "Real-time sync", "Instant PDF reports"],
    icon: TrendingUp,
    color: "bg-blue-600"
  },
  {
    tag: "Quality",
    title: "Standardized Academic Output",
    desc: "Ensure every project meets institutional benchmarks with built-in quality control and faculty guardrails.",
    points: ["Plagiarism deterrence", "Standardized templates", "Peer review logic"],
    icon: Star,
    color: "bg-indigo-600"
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 lg:py-40 bg-[#f8fbff] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 mb-20">
           <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-blue-600 font-bold text-[11px] uppercase tracking-[0.3em] mb-6"
              >
                Why ProjectHub?
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight"
              >
                Orchestrate Excellence. <br />
                <span className="text-slate-400 font-semibold text-3xl sm:text-5xl">At Institutional scale.</span>
              </motion.h2>
           </div>
           <motion.div 
             initial={{ opacity: 0 }} 
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="hidden lg:block pb-4"
           >
              <div className="flex items-center gap-4 text-slate-400 font-bold text-sm">
                 <span className="text-slate-900 italic">"The gold standard for BCA projects"</span>
                 <div className="h-4 w-px bg-slate-200" />
                 <div className="flex -space-x-2">
                    {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white" />)}
                 </div>
              </div>
           </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           {solutions.map((item, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1, duration: 0.8 }}
               className="group relative p-10 sm:p-14 rounded-[40px] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 transition-all overflow-hidden"
             >
                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center text-white mb-10 shadow-lg shadow-blue-500/20 group-hover:rotate-[10deg] transition-transform duration-500`}>
                   <item.icon className="w-6 h-6" />
                </div>
                
                <div className="text-blue-600 font-black text-[9px] uppercase tracking-widest mb-4">{item.tag}</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 tracking-tight leading-snug">{item.title}</h3>
                <p className="text-slate-500 text-base font-medium leading-relaxed mb-10">
                   {item.desc}
                </p>
                
                <ul className="space-y-4 mb-10">
                   {item.points.map((p, idx) => (
                     <li key={idx} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                        <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center text-blue-600"><Check className="w-3 h-3 stroke-[3]" /></div>
                        {p}
                     </li>
                   ))}
                </ul>
                
                <a href="/signup" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 group-hover:gap-3 transition-all">
                   Explore Solution <ArrowRight className="w-4 h-4" />
                </a>
                
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-slate-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
