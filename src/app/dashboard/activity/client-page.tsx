"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bell, Heart, MessageSquare, Pencil, Star, Users } from "lucide-react";

type ActivityKind = "my_actions" | "project_updates" | "social" | "system";

type ActivityItem = {
  id: string;
  kind: ActivityKind;
  title: string;
  detail?: string;
  createdAt: string;
};

export default function ActivityClient() {
  const [filter, setFilter] = useState<ActivityKind | "all">("all");
  const [items, setItems] = useState<ActivityItem[]>([]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const [dashRes, notifRes] = await Promise.all([
          fetch("/api/dashboard", { cache: "no-store" }),
          fetch("/api/notifications", { cache: "no-store" }),
        ]);

        const acts: ActivityItem[] = [];
        if (dashRes.ok) {
          const dash = await dashRes.json();
          // projects → updates
          (dash?.recentProjects || []).forEach((p: any) => {
            acts.push({
              id: `proj-${p.id}`,
              kind: "project_updates",
              title: `You updated “${p.title}”`,
              detail: `Status: ${p.status}`,
              createdAt: p.updatedAt,
            });
          });
          // comments/feedback already aggregated into activities (HTML string in older impl)
          (dash?.activities || []).forEach((a: any, idx: number) => {
            acts.push({
              id: `act-${idx}-${a.rawTime || a.time}`,
              kind: "system",
              title: String(a.text || "Activity").replace(/<[^>]*>/g, ""),
              createdAt: new Date(a.time).toISOString(),
            });
          });
        }

        if (notifRes.ok) {
          const notif = await notifRes.json();
          (notif?.notifications || []).slice(0, 20).forEach((n: any) => {
            acts.push({
              id: `notif-${n.id}`,
              kind: "system",
              title: n.title,
              detail: n.message,
              createdAt: n.createdAt,
            });
          });
        }

        acts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        if (!mounted) return;
        setItems(acts);
      } catch {
        if (!mounted) return;
        setItems([]);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((i) => i.kind === filter);
  }, [items, filter]);

  const groups = useMemo(() => {
    const byDay = new Map<string, ActivityItem[]>();
    for (const i of filtered) {
      const d = new Date(i.createdAt);
      const key = d.toDateString();
      if (!byDay.has(key)) byDay.set(key, []);
      byDay.get(key)!.push(i);
    }
    return [...byDay.entries()].map(([day, rows]) => ({ day, rows }));
  }, [filtered]);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">Activity Timeline</div>
          <div className="mt-1 text-sm text-slate-600">A unified feed of project updates and system events.</div>
        </div>
        <Button variant="outline" onClick={() => setItems((p) => p.map((x) => ({ ...x })))}>
          Mark All Read
        </Button>
      </div>

      <Card className="border-slate-200 p-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All" },
            { id: "my_actions", label: "My Actions" },
            { id: "project_updates", label: "Project Updates" },
            { id: "social", label: "Social" },
            { id: "system", label: "System" },
          ].map((t) => (
            <Button
              key={t.id}
              variant={filter === (t.id as any) ? "default" : "outline"}
              className={filter === (t.id as any) ? "bg-blue-600 hover:bg-blue-700" : ""}
              onClick={() => setFilter(t.id as any)}
            >
              {t.label}
            </Button>
          ))}
        </div>
      </Card>

      <div className="space-y-6">
        {groups.map((g) => (
          <div key={g.day} className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-500">{g.day}</div>
            <div className="space-y-3">
              {g.rows.map((a, idx) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Card className="border-slate-200 p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                        {a.kind === "system" ? <Bell className="size-5" /> :
                         a.kind === "project_updates" ? <Pencil className="size-5" /> :
                         a.kind === "social" ? <Heart className="size-5" /> :
                         <Users className="size-5" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="font-semibold text-slate-900">{a.title}</div>
                          <Badge variant="outline" className="border-slate-200 text-slate-600">
                            {new Date(a.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </Badge>
                        </div>
                        {a.detail ? <div className="mt-1 text-sm text-slate-600">{a.detail}</div> : null}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 ? (
          <Card className="border-slate-200 p-10 text-center text-sm text-slate-600">
            No activity yet.
          </Card>
        ) : null}
      </div>
    </div>
  );
}

