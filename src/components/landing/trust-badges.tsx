"use client";

import { motion } from "framer-motion";
import { ShieldCheck, UserCheck, BarChart2 } from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    description: "Enterprise-grade encryption for all project data and academic records.",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    icon: UserCheck,
    title: "Role-Based Access",
    description: "Granular permissions for students, faculty, and administrators.",
    color: "text-green-600",
    bg: "bg-green-50"
  },
  {
    icon: BarChart2,
    title: "Highly Scalable",
    description: "Built to handle thousands of concurrent project submissions effortlessly.",
    color: "text-cyan-600",
    bg: "bg-cyan-50"
  }
];

export function TrustBadges() {
  return (
    <section className="py-12 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex items-center gap-4 p-6 rounded-2xl border border-slate-100 bg-white hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  {item.title} <span className="text-green-500 text-[10px]">✓</span>
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
