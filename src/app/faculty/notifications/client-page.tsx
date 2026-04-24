"use client";

import { useEffect, useState } from "react";
import { Bell, Check, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

type Notif = {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
};

function typePill(type: string) {
  const t = (type || "").toLowerCase();
  if (t.includes("error") || t.includes("danger")) return "bg-red-50 text-red-700 border-red-200";
  if (t.includes("warning") || t.includes("amber")) return "bg-amber-50 text-amber-700 border-amber-200";
  if (t.includes("success") || t.includes("green")) return "bg-green-50 text-green-700 border-green-200";
  return "bg-blue-50 text-blue-700 border-blue-200";
}

export default function FacultyNotificationsClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Notif[]>([]);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/notifications", { cache: "no-store" });
        const json = await res.json();
        if (!mounted) return;
        setItems(json?.notifications || []);
        setUnread(json?.unreadCount || 0);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const markAll = async () => {
    await fetch("/api/notifications", { method: "PUT" });
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnread(0);
    router.refresh();
  };

  const markOne = async (id: string) => {
    await fetch("/api/notifications", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
    setUnread((u) => Math.max(0, u - 1));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-semibold tracking-tight text-slate-900">Notifications</div>
          <div className="mt-1 text-sm text-slate-600">Stay updated on student submissions and alerts</div>
        </div>
        <Button variant="outline" onClick={markAll}>
          <Check /> Mark All Read
        </Button>
      </div>

      <Card className="border-slate-200 overflow-hidden">
        <div className="divide-y divide-slate-200 bg-white">
          {loading ? (
            <div className="p-5 space-y-3">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
          ) : items.length === 0 ? (
            <div className="p-10 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Bell className="size-6" />
              </div>
              <div className="mt-3 font-semibold text-slate-900">All caught up!</div>
              <div className="mt-1 text-sm text-slate-600">No new notifications.</div>
            </div>
          ) : (
            items.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => markOne(n.id)}
                className="w-full px-5 py-4 text-left transition hover:bg-slate-50"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <span className={cn("inline-block size-2 rounded-full", n.isRead ? "bg-slate-300" : "bg-blue-600")} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className={cn("truncate font-semibold", n.isRead ? "text-slate-700" : "text-slate-900")}>
                        {n.title}
                      </div>
                      <Badge variant="outline" className={cn("border", typePill(n.type))}>
                        {n.type || "info"}
                      </Badge>
                    </div>
                    <div className="mt-1 line-clamp-2 text-sm text-slate-600">{n.message}</div>
                    <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                      <Clock className="size-3" /> {new Date(n.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}

