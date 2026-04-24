"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bell, 
  CheckCheck, 
  Trash2, 
  MessageSquare, 
  CheckCircle2, 
  AlertTriangle, 
  Info,
  Clock,
  ArrowRight,
  MoreVertical,
  Zap,
  Filter,
  X,
  Mail
} from "lucide-react";
import { toast } from "sonner";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "review" | "system" | "social";
  isRead: boolean;
  createdAt: string;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<"all" | "review" | "system" | "social">("all");

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await fetch("/api/notifications");
      if (res.ok) {
        const data = await res.json();
        // Decorate with category types for high-fidelity look
        setNotifications((data.notifications || []).map((n: any, i: number) => ({
          ...n,
          type: i % 3 === 0 ? "review" : i % 3 === 1 ? "system" : "social"
        })));
      }
    } catch {
      toast.error("Signal channel offline");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return notifications;
    return notifications.filter(n => n.type === activeCategory);
  }, [notifications, activeCategory]);

  const markRead = async (id: string) => {
    try {
      const res = await fetch(`/api/notifications/${id}/read`, { method: "POST" });
      if (res.ok) {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
      }
    } catch {}
  };

  const markAllRead = async () => {
    try {
      const res = await fetch("/api/notifications", { method: "PUT" });
      if (res.ok) {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        toast.success("All signals acknowledged");
      }
    } catch {
      toast.error("Acknowledgement failed");
    }
  };

  const clearAll = () => {
    setNotifications([]);
    toast.success("Signal archives cleared");
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "review": return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case "system": return <Zap className="w-4 h-4 text-blue-500" />;
      case "social": return <MessageSquare className="w-4 h-4 text-indigo-500" />;
      default: return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* ── Header ── */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Signal Center</h1>
          <p className="text-slate-500 mt-1 font-medium">Manage institutional alerts and project updates.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={markAllRead}
            disabled={!notifications.some(n => !n.isRead)}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-30 active:scale-95"
          >
            <CheckCheck className="w-4 h-4" /> Acknowledge All
          </button>
          <button 
            onClick={clearAll}
            className="p-2.5 bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-100 rounded-xl transition-all"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {["all", "review", "system", "social"].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as any)}
            className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeCategory === cat 
                ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20" 
                : "bg-white text-slate-500 hover:bg-slate-50 border border-slate-200"
            }`}
          >
            {cat} {cat === 'all' ? '' : `Signals`}
          </button>
        ))}
      </section>

      {/* ── Notification Feed ── */}
      <main className="space-y-3">
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-20 bg-slate-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-20 text-center bg-white border border-slate-200 border-dashed rounded-3xl">
             <Bell className="w-12 h-12 text-slate-100 mx-auto mb-4" />
             <h4 className="text-lg font-bold text-slate-800">No signals detected</h4>
             <p className="text-slate-500 text-sm mt-1">Your communication channel is currently clear.</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filtered.map((n, i) => (
              <motion.div
                key={n.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => !n.isRead && markRead(n.id)}
                className={`flex items-start gap-4 p-5 rounded-2xl border transition-all cursor-pointer group ${
                  n.isRead 
                    ? "bg-white border-slate-100 opacity-60" 
                    : "bg-white border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                  {getTypeIcon(n.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-4">
                     <h3 className={`font-black text-sm tracking-tight truncate ${n.isRead ? "text-slate-500" : "text-slate-900"}`}>
                       {n.title}
                     </h3>
                     <time className="text-[10px] font-bold text-slate-400 uppercase whitespace-nowrap">
                       {new Date(n.createdAt).toLocaleDateString()}
                     </time>
                  </div>
                  <p className={`text-xs mt-1 leading-relaxed line-clamp-2 ${n.isRead ? "text-slate-400" : "text-slate-600 font-medium"}`}>
                    {n.message}
                  </p>
                </div>

                {!n.isRead && (
                  <div className="w-2 h-2 rounded-full bg-blue-600 mt-1 animate-pulse" />
                )}
                
                <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors opacity-0 group-hover:opacity-100">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
