"use client";

import { motion } from "framer-motion";
import { User, GraduationCap, ShieldCheck, CheckCircle2 } from "lucide-react";

const roles = [
  {
    role: "Student",
    headline: "Submit projects on time",
    icon: User,
    color: "from-blue-600 to-cyan-500",
    bullets: [
      "Intuitive project dashboard",
      "Automated deadline alerts",
      "Seamless code submission",
      "AI-driven self-assessment"
    ]
  },
  {
    role: "Faculty",
    headline: "Review with ease",
    icon: GraduationCap,
    color: "from-amber-500 to-orange-500",
    bullets: [
      "Streamlined review pipeline",
      "Inline code annotations",
      "Bulk evaluation tools",
      "Performance analytics"
    ]
  },
  {
    role: "Admin",
    headline: "Track everything",
    icon: ShieldCheck,
    color: "from-emerald-500 to-teal-500",
    bullets: [
      "Full institutional visibility",
      "User role management",
      "Global announcement system",
      "Security & audit logging"
    ]
  }
];

export function UseCases() {
  return (
    <section id="use-cases" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Empowering Every Stakeholder in <br />
            <span className="text-blue-600">Academic Project Management</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roles.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-[1px] rounded-[40px] overflow-hidden group bg-slate-100 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2"
            >
              {/* Gradient Border Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative bg-white rounded-[39px] p-10 h-full flex flex-col">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-8 shadow-lg shadow-blue-600/10 group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-7 h-7" />
                </div>
                
                <span className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] mb-3 block">
                  {item.role}
                </span>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">
                  {item.headline}
                </h3>
                
                <div className="space-y-4 mt-auto">
                  {item.bullets.map((bullet, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-100 group-hover:text-blue-500 transition-colors" />
                      <span className="text-sm font-bold text-slate-500 group-hover:text-slate-700 transition-colors">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
