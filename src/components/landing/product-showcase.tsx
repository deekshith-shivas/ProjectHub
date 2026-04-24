"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, ShieldCheck, GraduationCap, CheckCircle } from "lucide-react";

const views = [
  {
    id: "student",
    label: "Student View",
    icon: User,
    title: "Streamlined Submission Portal",
    description: "Empowering BCA students to manage their entire academic portfolio with high-fidelity tracking and AI feedback.",
    features: [
      "Intuitive project dashboard",
      "Real-time AI structure review",
      "Dynamic resume builder",
      "Version history & snapshots"
    ],
    color: "blue"
  },
  {
    id: "faculty",
    label: "Faculty View",
    icon: GraduationCap,
    title: "Advanced Review Studio",
    description: "Designed for academic supervisors to efficiently evaluate, annotate, and grade project submissions.",
    features: [
      "Centralized review pipeline",
      "Integrated feedback studio",
      "Automated plagiarism checks",
      "Student progress analytics"
    ],
    color: "cyan"
  },
  {
    id: "admin",
    label: "Admin View",
    icon: ShieldCheck,
    title: "Institutional Governance",
    description: "A bird's-eye view for administrators to manage departments, faculty assignments, and institutional growth.",
    features: [
      "User role management",
      "Broad-scale analytics",
      "Global announcements",
      "Security & audit logs"
    ],
    color: "emerald"
  }
];

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState("student");
  const activeView = views.find((v) => v.id === activeTab)!;

  return (
    <section id="showcase" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Built for Every Role in the <br />
            <span className="text-blue-600">Academic Ecosystem</span>
          </motion.h2>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {views.map((view) => (
            <button
              key={view.id}
              onClick={() => setActiveTab(view.id)}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all duration-300 ${
                activeTab === view.id
                  ? "bg-blue-600 text-white shadow-xl shadow-blue-600/20 scale-105"
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              }`}
            >
              <view.icon className="w-5 h-5" />
              {view.label}
            </button>
          ))}
        </div>

        {/* Showcase Area */}
        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            >
              {/* Feature Info */}
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6 tracking-tight">
                  {activeView.title}
                </h3>
                <p className="text-lg text-slate-600 font-medium mb-10 leading-relaxed">
                  {activeView.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeView.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-bold text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Styled Mockup Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-blue-600/5 rounded-[40px] blur-3xl -z-10 group-hover:bg-blue-600/10 transition-colors" />
                <div className="bg-white rounded-[40px] border border-slate-200 shadow-2xl p-6 overflow-hidden relative">
                  {/* Decorative Dashboard Header */}
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="w-32 h-2 rounded-full bg-slate-100" />
                  </div>
                  
                  {/* Dashboard Content Mock */}
                  <div className="space-y-6">
                    <div className="h-40 bg-slate-50 rounded-2xl flex items-center justify-center border border-dashed border-slate-200">
                       <span className="text-slate-300 font-bold italic">Dashboard Mockup - {activeView.label}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-24 bg-blue-50 rounded-2xl border border-blue-100/50" />
                      <div className="h-24 bg-cyan-50 rounded-2xl border border-cyan-100/50" />
                      <div className="h-24 bg-indigo-50 rounded-2xl border border-indigo-100/50" />
                    </div>
                    <div className="h-10 bg-slate-50 rounded-xl" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
