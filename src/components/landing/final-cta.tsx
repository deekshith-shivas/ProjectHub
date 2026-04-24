"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Play } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[64px] overflow-hidden bg-gradient-to-br from-blue-600 to-cyan-500 p-12 md:p-24 text-center shadow-3xl shadow-blue-500/20"
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter leading-tight animate-slide-up">
              Ready to Streamline Your <br />
              Academic Projects?
            </h2>
            <p className="text-lg md:text-xl text-white/90 font-medium mb-12 max-w-xl mx-auto leading-relaxed">
              Join 500+ BCA students and faculty already using ProjectHub 
              to automate reviews and track institutional growth.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/signup"
                className="px-10 py-5 bg-white text-blue-600 font-black rounded-3xl shadow-2xl hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                Get Started Free <ChevronRight className="w-5 h-5" />
              </Link>
              <button
                className="px-10 py-5 bg-blue-700/30 backdrop-blur-md text-white border border-blue-400/30 font-black rounded-3xl hover:bg-blue-700/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                 <Play className="w-4 h-4 fill-current" />
                 View Demo
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-white/60 text-xs font-black uppercase tracking-[0.3em]">
               <span>✓ 7-Day Free Trial</span>
               <span>✓ Instititional Setup</span>
               <span>✓ API Access</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
