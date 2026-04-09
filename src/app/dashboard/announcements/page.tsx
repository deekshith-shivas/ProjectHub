"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Megaphone,
  AlertTriangle,
  AlertCircle,
  Info,
  Clock,
  Loader2,
  Bell,
} from "lucide-react";

/* ─── Types ─── */
interface Announcement {
  id: string;
  title: string;
  message: string;
  priority: "normal" | "important" | "urgent";
  authorName: string;
  createdAt: string;
}

/* ─── Priority Config ─── */
const priorityConfig = {
  normal: {
    label: "Normal",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    icon: Info,
    dot: "bg-blue-400",
  },
  important: {
    label: "Important",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
    icon: AlertCircle,
    dot: "bg-amber-400",
  },
  urgent: {
    label: "Urgent",
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/20",
    icon: AlertTriangle,
    dot: "bg-red-400",
  },
};

/* ─── Loading Skeleton ─── */
function AnnouncementSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-6 animate-pulse space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-2">
          <div className="h-5 w-48 rounded-lg bg-white/[0.06]" />
          <div className="h-3 w-24 rounded bg-white/[0.04]" />
        </div>
        <div className="h-6 w-20 rounded-lg bg-white/[0.06]" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-white/[0.04]" />
        <div className="h-3 w-3/4 rounded bg-white/[0.04]" />
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  const fetchAnnouncements = useCallback(async () => {
    try {
      const res = await fetch("/api/announcements");
      if (res.ok) {
        const data = await res.json();
        setAnnouncements(data);
      }
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  const filteredAnnouncements =
    filter === "all"
      ? announcements
      : announcements.filter((a) => a.priority === filter);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white">Announcements</h1>
        <p className="text-sm text-white/40 mt-1">
          Stay updated with the latest announcements from faculty and admin
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {[
          { value: "all", label: "All" },
          { value: "urgent", label: "Urgent" },
          { value: "important", label: "Important" },
          { value: "normal", label: "Normal" },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
              filter === tab.value
                ? "bg-violet-500/15 text-violet-300 border border-violet-500/25"
                : "text-white/35 hover:text-white/55 hover:bg-white/[0.04] border border-transparent"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      {/* Announcements List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <AnnouncementSkeleton key={i} />
          ))}
        </div>
      ) : filteredAnnouncements.length > 0 ? (
        <div className="space-y-4">
          {filteredAnnouncements.map((announcement, index) => {
            const config = priorityConfig[announcement.priority] || priorityConfig.normal;
            const PriorityIcon = config.icon;

            return (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] shrink-0 mt-0.5">
                      <PriorityIcon className={`w-4 h-4 ${config.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-white/90">
                        {announcement.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <span className="text-[10px] text-white/25">
                          by {announcement.authorName}
                        </span>
                        <span className="text-[10px] text-white/15 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(announcement.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg border ${config.bg} ${config.color}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                    {config.label}
                  </span>
                </div>
                <div className="ml-12">
                  <p className="text-sm text-white/50 leading-relaxed whitespace-pre-wrap">
                    {announcement.message}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center py-20 px-4 text-center"
        >
          <div className="relative mb-6">
            <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <Bell className="w-9 h-9 text-white/[0.15]" strokeWidth={1.5} />
            </div>
            <div className="absolute inset-0 -z-10 w-20 h-20 rounded-2xl bg-violet-500/[0.05] blur-xl" />
          </div>
          <h3 className="text-lg font-semibold text-white/70 mb-2">
            No announcements
          </h3>
          <p className="text-sm text-white/30 max-w-sm leading-relaxed">
            {filter !== "all"
              ? `No ${filter} announcements to show.`
              : "There are no announcements at the moment. Check back later!"}
          </p>
        </motion.div>
      )}
    </div>
  );
}
