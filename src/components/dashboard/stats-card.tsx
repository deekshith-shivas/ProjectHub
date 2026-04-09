"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";

/* ─── Props ─── */
interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  change?: number; // percentage, e.g. 12.5 or -3.2
  color?: {
    from: string;
    to: string;
    shadow?: string;
  };
  prefix?: string;
  suffix?: string;
}

/* ─── Animated Counter ─── */
function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  inView,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
}) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!inView) return;

    const duration = 1200; // ms
    startRef.current = null;

    const animate = (timestamp: number) => {
      if (startRef.current === null) {
        startRef.current = timestamp;
      }
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * target));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setDisplay(target);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, target]);

  // Format number with commas
  const formatted = display.toLocaleString();

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ─── Stats Card ─── */
export function StatsCard({
  title,
  value,
  icon: Icon,
  change,
  color = {
    from: "from-violet-500",
    to: "to-cyan-500",
    shadow: "shadow-violet-500/20",
  },
  prefix = "",
  suffix = "",
}: StatsCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  const isPositive = change !== undefined && change >= 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl p-5 relative overflow-hidden group cursor-default"
    >
      {/* Background glow on hover */}
      <div
        className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${color.from} ${color.to} opacity-0 group-hover:opacity-[0.06] blur-2xl transition-opacity duration-500`}
      />

      <div className="flex items-start justify-between relative z-10">
        {/* Left: Text */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-white/40 uppercase tracking-wider">
            {title}
          </p>
          <p className="text-2xl font-bold text-white tracking-tight">
            <AnimatedCounter
              target={value}
              prefix={prefix}
              suffix={suffix}
              inView={inView}
            />
          </p>

          {/* Change indicator */}
          {change !== undefined && (
            <div className="flex items-center gap-1.5">
              <div
                className={`flex items-center gap-0.5 text-[11px] font-medium ${
                  isPositive
                    ? "text-emerald-400"
                    : "text-red-400"
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>{Math.abs(change)}%</span>
              </div>
              <span className="text-[11px] text-white/25">vs last month</span>
            </div>
          )}
        </div>

        {/* Right: Icon */}
        <div
          className={`flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${color.from} ${color.to} ${color.shadow ?? "shadow-violet-500/20"} shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
    </motion.div>
  );
}
