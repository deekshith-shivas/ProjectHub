"use client";

import { motion } from "framer-motion";
import { UploadCloud, MessageSquareText, Award, ChevronRight } from "lucide-react";

const steps = [
  {
    icon: UploadCloud,
    title: "Create & Submit",
    desc: "Seamlessly upload your project documentation and code for departmental review.",
    color: "bg-blue-600",
    shadow: "shadow-blue-600/20"
  },
  {
    icon: MessageSquareText,
    title: "Faculty Review",
    desc: "Get context-aware feedback from assigned faculty mentors and refine your work.",
    color: "bg-amber-500",
    shadow: "shadow-amber-500/20"
  },
  {
    icon: Award,
    title: "Get Approved",
    desc: "Earn graduation credits and showcase your verified projects on your public profile.",
    color: "bg-green-600",
    shadow: "shadow-green-600/20"
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            A Streamlined Academic <br />
            <span className="text-blue-600">Workflow Pipeline</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto"
          >
            From initial submission to final graduation approval, manage the entire 
            project lifecycle in three simple steps.
          </motion.p>
        </div>

        <div className="relative">
          {/* Horizontal Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[28%] left-[10%] right-[10%] h-0.5 bg-slate-200 -z-10 bg-grid-slate-200" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group text-center flex flex-col items-center"
              >
                {/* Number Badge */}
                <div className="absolute -top-4 -left-4 lg:left-1/2 lg:-translate-x-12 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold shadow-lg border-2 border-slate-50 group-hover:scale-110 transition-transform z-20">
                  {index + 1}
                </div>

                {/* Step Icon Card */}
                <div className={`w-24 h-24 rounded-[32px] ${step.color} ${step.shadow} flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform`}>
                  <step.icon className="w-10 h-10" />
                </div>

                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:border-blue-100">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 font-medium leading-relaxed text-sm">
                    {step.desc}
                  </p>
                </div>

                {/* Arrow (Mobile) */}
                {index < 2 && (
                  <div className="lg:hidden absolute -bottom-10 left-1/2 -translate-x-1/2 text-slate-300">
                    <ChevronRight className="w-8 h-8 rotate-90" />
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
