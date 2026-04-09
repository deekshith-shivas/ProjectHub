"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/15 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl sm:rounded-[2rem] overflow-hidden"
        >
          {/* Glass card background */}
          <div className="glass-strong rounded-3xl sm:rounded-[2rem] p-8 sm:p-12 lg:p-16 text-center">
            {/* Decorative gradient */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

            <div className="relative">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 shadow-xl shadow-violet-500/25 mb-6 sm:mb-8"
              >
                <Sparkles className="w-7 h-7 text-white" />
              </motion.div>

              {/* Headline */}
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 sm:mb-5 leading-tight">
                Start building smarter
                <br />
                <span className="gradient-text">academic projects today</span>
              </h2>

              {/* Subtext */}
              <p className="max-w-xl mx-auto text-sm sm:text-base text-white/40 leading-relaxed mb-8 sm:mb-10">
                Join thousands of students and faculty already using ProjectHub
                to streamline their academic project workflow. Set up in minutes,
                see results from day one.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <a
                  href="/signup"
                  className="group relative inline-flex items-center gap-2.5 px-8 py-4 text-sm sm:text-base font-semibold text-white rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 shadow-xl shadow-violet-500/25 transition-all hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Get Started — It&apos;s Free
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-4 text-sm font-medium text-white/50 hover:text-white/80 transition-colors"
                >
                  Talk to our team
                </a>
              </div>

              {/* Trust line */}
              <p className="mt-6 sm:mt-8 text-xs text-white/20">
                Free for students &middot; No credit card required &middot; Setup
                in 2 minutes
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
