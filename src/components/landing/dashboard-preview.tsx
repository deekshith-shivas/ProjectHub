"use client";

import { motion } from "framer-motion";
import { Terminal, Shield, Activity } from "lucide-react";

export default function DashboardPreview() {
  return (
    <section id="preview" className="relative py-24 sm:py-32 bg-[#f8fbff] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* Left: Content */}
          <div className="lg:w-1/3">
             <motion.div
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-6"
             >
               <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">Live Interface</span>
             </motion.div>
             
             <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
               Unified <br />
               <span className="text-slate-400 font-semibold">Command Center</span>
             </h2>
             
             <div className="space-y-8">
                {[
                  { icon: Terminal, title: "Integrated Terminal", desc: "Real-time project state monitoring." },
                  { icon: Shield, title: "Vault Logic", desc: "Encrypted data transmission." },
                  { icon: Activity, title: "AI Analytics", desc: "Live evolution metrics." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5">
                     <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm border border-slate-100 shrink-0">
                        <item.icon className="w-5 h-5" />
                     </div>
                     <div>
                        <h4 className="text-slate-900 font-bold text-sm mb-1">{item.title}</h4>
                        <p className="text-slate-500 font-medium text-[11px] leading-relaxed">{item.desc}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Right: Premium Mockup */}
          <div className="lg:w-2/3 relative">
             <div className="absolute -inset-10 bg-blue-400/5 blur-[120px] rounded-full pointer-events-none" />
             
             <motion.div
               initial={{ opacity: 0, scale: 0.95, y: 40 }}
               whileInView={{ opacity: 1, scale: 1, y: 0 }}
               viewport={{ once: true }}
               className="relative rounded-[40px] bg-white border border-slate-100 shadow-[0_48px_100px_-20px_rgba(30,58,138,0.1)] overflow-hidden aspect-[16/10]"
             >
                {/* Mockup Header */}
                <div className="h-14 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between px-8">
                   <div className="flex gap-2">
                       <div className="w-3 h-3 rounded-full bg-slate-200" />
                       <div className="w-3 h-3 rounded-full bg-slate-200" />
                       <div className="w-3 h-3 rounded-full bg-slate-200" />
                   </div>
                   <div className="px-6 py-1 rounded-full bg-white border border-slate-100 text-[10px] text-slate-400 font-mono">
                      dashboard.hub/intelligence
                   </div>
                   <div className="w-6 h-6 rounded-lg bg-blue-50" />
                </div>

                {/* Grid layout */}
                <div className="p-10 flex h-full">
                   <div className="w-1/3 border-r border-slate-100 pr-10 hidden md:block">
                      <div className="h-4 w-full bg-slate-100 rounded-lg mb-10" />
                      {[40, 60, 30, 80].map((w, i) => (
                        <div key={i} className="h-3 bg-slate-50 rounded-lg mb-4" style={{ width: `${w}%` }} />
                      ))}
                   </div>
                   <div className="flex-1 pl-10">
                      <div className="grid grid-cols-2 gap-8 mb-10">
                         <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 h-32 flex flex-col justify-between">
                            <div className="w-8 h-8 rounded-lg bg-blue-100" />
                            <div className="h-3 w-1/2 bg-slate-200 rounded" />
                         </div>
                         <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 h-32 flex flex-col justify-between">
                            <div className="w-8 h-8 rounded-lg bg-indigo-100" />
                            <div className="h-3 w-1/2 bg-slate-200 rounded" />
                         </div>
                      </div>
                      <div className="h-48 w-full bg-blue-50/30 rounded-3xl border border-blue-50 p-8">
                         <div className="flex gap-1 h-full items-end">
                            {[20, 40, 30, 70, 50, 90, 60, 80, 40, 50, 70].map((h, i) => (
                               <div key={i} className="flex-1 bg-blue-100 rounded-t" style={{ height: `${h}%` }} />
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
