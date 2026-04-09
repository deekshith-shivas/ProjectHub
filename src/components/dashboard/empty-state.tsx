"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

/* ─── Props ─── */
interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

/* ─── Empty State ─── */
export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      {/* Large faded icon */}
      <div className="relative mb-6">
        <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
          <Icon className="w-9 h-9 text-white/[0.15]" strokeWidth={1.5} />
        </div>
        {/* Subtle glow behind icon */}
        <div className="absolute inset-0 -z-10 w-20 h-20 rounded-2xl bg-violet-500/[0.05] blur-xl" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-white/70 mb-2">{title}</h3>

      {/* Description */}
      {description && (
        <p className="text-sm text-white/30 max-w-sm leading-relaxed mb-6">
          {description}
        </p>
      )}

      {/* CTA Button */}
      {actionLabel && actionHref && (
        <Link href={actionHref}>
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow duration-300"
          >
            {actionLabel}
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </Link>
      )}
    </motion.div>
  );
}
