"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Lock, DatabaseZap, CheckCircle } from "lucide-react";

const securityFeatures = [
  {
    title: "Data Encryption",
    desc: "All academic records and project code are encrypted at rest with AES-256 and in transit with TLS 1.3.",
    icon: Lock,
    color: "bg-blue-600"
  },
  {
    title: "Role-Based Access",
    desc: "Granular permissions system ensures students, faculty, and admins only see what they are authorized to.",
    icon: ShieldCheck,
    color: "bg-cyan-600"
  },
  {
    title: "Secure Cloud Storage",
    desc: "High-available, distributed storage across multiple regions with automatic daily disaster recovery backups.",
    icon: DatabaseZap,
    color: "bg-blue-500"
  }
];

export function Security() {
  return (
    <section id="security" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 px-4">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Securing the Future of <br />
            <span className="text-blue-600">Institutional Knowledge</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto"
          >
            We take institutional data security seriously, employing industry-standard 
            protocols to protect every submission and evaluation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {securityFeatures.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-2xl hover:border-blue-100 hover:-translate-y-2 group"
            >
              <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center text-white mb-8 shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed mb-8">
                {item.desc}
              </p>
              <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest leading-none">
                 <CheckCircle className="w-4 h-4" /> Enterprise-ready
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
