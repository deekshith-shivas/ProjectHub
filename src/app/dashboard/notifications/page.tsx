"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  CheckCircle,
  Info,
  AlertTriangle,
  XCircle,
  Heart,
  MessageSquare,
  CheckCheck,
  Loader2,
} from "lucide-react";
import { EmptyState } from "@/components/dashboard/empty-state";

/* ─── Types ─── */
interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

/* ─── Notification Icon Mapping ─── */
const typeConfig: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string; bg: string }> = {
  success: { icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/15" },
  info: { icon: Info, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/15" },
  warning: { icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/15" },
  error: { icon: XCircle, color: "text-red-400", bg: "bg-red-500/10 border-red-500/15" },
  like: { icon: Heart, color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/15" },
  comment: { icon: MessageSquare, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/15" },
  feedback: { icon: MessageSquare, color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/15" },
};

/* ─── Relative Time Helper ─── */
function relativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffSecs < 60) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffWeeks < 4) return `${diffWeeks}w ago`;
  return `${diffMonths}mo ago`;
}

/* ─── Skeleton ─── */
function NotificationsSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="glass-card rounded-xl p-4 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/[0.06] shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/4 rounded bg-white/[0.06]" />
            <div className="h-3 w-full rounded bg-white/[0.04]" />
            <div className="h-3 w-20 rounded bg-white/[0.04]" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Main Notifications Page ─── */
export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [markingAll, setMarkingAll] = useState(false);
  const [markingId, setMarkingId] = useState<string | null>(null);

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await fetch("/api/notifications");
      if (res.ok) {
        const data = await res.json();
        setNotifications(data.notifications);
        setUnreadCount(data.unreadCount);
      }
    } catch {
      // Silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Mark single as read
  const markAsRead = async (id: string) => {
    if (markingId) return;
    setMarkingId(id);
    try {
      await fetch(`/api/notifications/${id}/read`, { method: "POST" });
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch {
      // Ignore
    } finally {
      setMarkingId(null);
    }
  };

  // Mark all as read
  const markAllAsRead = async () => {
    if (markingAll) return;
    setMarkingAll(true);
    try {
      await fetch("/api/notifications", { method: "PUT" });
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch {
      // Ignore
    } finally {
      setMarkingAll(false);
    }
  };

  // Filtered notifications
  const filtered = filter === "unread"
    ? notifications.filter((n) => !n.isRead)
    : notifications;

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Page Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Notifications</h1>
            <p className="text-sm text-white/40 mt-1">
              Stay updated on your project activity.
              {unreadCount > 0 && (
                <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-400 border border-red-500/15">
                  {unreadCount} unread
                </span>
              )}
            </p>
          </div>
          {unreadCount > 0 && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={markAllAsRead}
              disabled={markingAll}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-violet-300 bg-violet-500/10 border border-violet-500/15 hover:bg-violet-500/15 hover:border-violet-500/25 transition-all duration-200 disabled:opacity-50"
            >
              {markingAll ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CheckCheck className="w-3.5 h-3.5" />
              )}
              Mark All Read
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
        className="flex items-center gap-1 bg-white/[0.03] rounded-xl p-1 border border-white/[0.06] w-fit"
      >
        {(["all", "unread"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
              filter === tab
                ? "bg-violet-500/15 text-violet-300 shadow-sm"
                : "text-white/40 hover:text-white/60 hover:bg-white/[0.04]"
            }`}
          >
            {tab === "all" ? `All` : "Unread"}
            {tab === "unread" && unreadCount > 0 && (
              <span className="ml-1.5 text-[10px] font-bold">{unreadCount}</span>
            )}
          </button>
        ))}
      </motion.div>

      {/* Notifications List */}
      {loading ? (
        <NotificationsSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={filter === "unread" ? "All caught up!" : "No notifications"}
          description={filter === "unread" ? "You've read all your notifications. Nice work!" : "You don't have any notifications yet."}
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="space-y-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((notification, index) => {
              const cfg = typeConfig[notification.type] || typeConfig.info;
              const Icon = cfg.icon;

              return (
                <motion.div
                  key={notification.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                  onClick={() => !notification.isRead && markAsRead(notification.id)}
                  className={`
                    group glass-card rounded-xl p-4 flex items-start gap-3 cursor-pointer transition-all duration-200
                    ${notification.isRead
                      ? "border-white/[0.06] opacity-70"
                      : "border-l-2 border-l-violet-500/50 bg-white/[0.04]"
                    }
                    hover:bg-white/[0.03]
                  `}
                >
                  {/* Icon */}
                  <div className={`flex items-center justify-center w-10 h-10 rounded-xl border shrink-0 ${cfg.bg}`}>
                    <Icon className={`w-4.5 h-4.5 ${cfg.color}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className={`text-sm font-semibold truncate ${notification.isRead ? "text-white/50" : "text-white/80"}`}>
                        {notification.title}
                      </h4>
                      {!notification.isRead && (
                        <span className="shrink-0 w-2 h-2 rounded-full bg-violet-500 shadow-sm shadow-violet-500/30 mt-1.5" />
                      )}
                    </div>
                    <p className={`text-xs mt-0.5 leading-relaxed ${notification.isRead ? "text-white/25" : "text-white/40"}`}>
                      {notification.message}
                    </p>
                    <span className="text-[10px] text-white/15 mt-1.5 block">
                      {relativeTime(notification.createdAt)}
                    </span>
                  </div>

                  {/* Mark as read indicator for unread */}
                  {!notification.isRead && markingId === notification.id && (
                    <Loader2 className="w-4 h-4 text-white/20 animate-spin shrink-0 mt-1" />
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
