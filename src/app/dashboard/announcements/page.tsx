"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Megaphone,
  AlertTriangle,
  AlertCircle,
  Info,
  Clock,
  Bell,
} from "lucide-react";
import "../dashboard.css";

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
    label: "Normal Signal",
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-100",
    icon: Info,
    dot: "bg-blue-600",
  },
  important: {
    label: "High Priority",
    color: "text-amber-600",
    bg: "bg-amber-50 border-amber-100",
    icon: AlertCircle,
    dot: "bg-amber-600",
  },
  urgent: {
    label: "Urgent Alert",
    color: "text-red-600",
    bg: "bg-red-50 border-red-100",
    icon: AlertTriangle,
    dot: "bg-red-600",
  },
};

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
    } catch { }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  const filteredAnnouncements =
    filter === "all"
      ? announcements
      : announcements.filter((a) => a.priority === filter);

  if (loading) {
    return (
      <div className="ds-container flex items-center justify-center h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-blue-100 border-t-blue-600 rounded-full" />
      </div>
    );
  }

  return (
    <div className="ds-container pb-24">
      {/* Page Header */}
      <div className="ds-header">
        <div>
          <div className="ds-breadcrumb">
            <span>Communication</span> <span className="opacity-30">/</span> <span>Global Broadcasts</span>
          </div>
          <h1 className="ds-title flex items-center gap-3">
             <Bell className="w-10 h-10 text-blue-600" /> Announcements
          </h1>
          <p className="ds-subtitle">Section 11: Stay synchronized with institutional directives, academic updates, and system alerts.</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-xl w-fit mb-10">
        {[
          { value: "all", label: "All Signals" },
          { value: "urgent", label: "Urgent" },
          { value: "important", label: "Important" },
          { value: "normal", label: "Normal" },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-8 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${filter === tab.value
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Announcements List */}
      <div className="space-y-6">
        {filteredAnnouncements.length > 0 ? (
          filteredAnnouncements.map((announcement, index) => {
            const config = priorityConfig[announcement.priority] || priorityConfig.normal;
            const PriorityIcon = config.icon;

            return (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="ds-card p-10 ds-card-hover border-none shadow-sm flex items-start gap-8"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${config.bg}`}>
                  <PriorityIcon className={`w-6 h-6 ${config.color}`} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-black text-slate-900 tracking-tight mb-1">
                        {announcement.title}
                      </h3>
                      <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <span>By {announcement.authorName}</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {new Date(announcement.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <span className={`inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border ${config.bg} ${config.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                      {config.label}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium whitespace-pre-wrap">
                    {announcement.message}
                  </p>
                </div>
              </motion.div>
            );
          })
        ) : (
          <div className="ds-card p-24 text-center border-dashed">
             <Bell className="w-16 h-16 text-slate-100 mx-auto mb-6" />
             <h4 className="text-xl font-black text-slate-300">No active signals match this criteria.</h4>
          </div>
        )}
      </div>
    </div>
  );
}
