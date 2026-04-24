"use client";

import { useEffect, useMemo, useState } from "react";
import { addMonths, format, startOfMonth, subMonths } from "date-fns";
import { motion } from "framer-motion";
import { CalendarDays, Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { loadDeadlines, saveDeadlines, type StudentDeadline } from "@/lib/local-store/student";
import { cn } from "@/lib/utils";

function daysUntil(date: string) {
  const ms = new Date(date + "T00:00:00").getTime() - new Date().setHours(0, 0, 0, 0);
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

function urgencyLabel(days: number) {
  if (days <= 0) return { label: "OVERDUE", cls: "bg-red-50 text-red-700 border border-red-200" };
  if (days === 1) return { label: "TOMORROW", cls: "bg-red-50 text-red-700 border border-red-200" };
  if (days <= 3) return { label: `IN ${days} DAYS`, cls: "bg-amber-50 text-amber-700 border border-amber-200" };
  return { label: "UPCOMING", cls: "bg-green-50 text-green-700 border border-green-200" };
}

function dotFor(type: StudentDeadline["type"]) {
  if (type === "submission") return "bg-red-600";
  if (type === "review") return "bg-amber-500";
  if (type === "event") return "bg-green-600";
  return "bg-blue-600";
}

export default function DeadlinesClient() {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState(() => format(new Date(), "yyyy-MM-dd"));
  const [items, setItems] = useState<StudentDeadline[]>([]);

  const [qaTitle, setQaTitle] = useState("");
  const [qaDate, setQaDate] = useState(() => format(new Date(), "yyyy-MM-dd"));
  const [qaType, setQaType] = useState<StudentDeadline["type"]>("personal");

  useEffect(() => {
    setItems(loadDeadlines());
  }, []);

  useEffect(() => {
    saveDeadlines(items);
  }, [items]);

  const byDate = useMemo(() => {
    const map = new Map<string, StudentDeadline[]>();
    for (const d of items) {
      if (!map.has(d.date)) map.set(d.date, []);
      map.get(d.date)!.push(d);
    }
    return map;
  }, [items]);

  const monthCells = useMemo(() => {
    const start = startOfMonth(month);
    const year = start.getFullYear();
    const m = start.getMonth();
    const firstWeekday = start.getDay(); // 0 Sun
    const daysInMonth = new Date(year, m + 1, 0).getDate();
    const cells: Array<string | null> = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(format(new Date(year, m, d), "yyyy-MM-dd"));
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [month]);

  const upcoming = useMemo(() => {
    const todayKey = format(new Date(), "yyyy-MM-dd");
    return [...items]
      .filter((d) => !d.completed && d.date >= todayKey)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 6);
  }, [items]);

  const timeline = useMemo(() => {
    return [...items].sort((a, b) => a.date.localeCompare(b.date));
  }, [items]);

  const selected = useMemo(() => byDate.get(selectedDate) || [], [byDate, selectedDate]);

  const quickAdd = () => {
    const id = crypto.randomUUID?.() || String(Date.now());
    const next: StudentDeadline = {
      id,
      title: qaTitle.trim() || "Untitled",
      date: qaDate,
      type: qaType,
      createdAt: new Date().toISOString(),
    };
    setItems((p) => [next, ...p]);
    setQaTitle("");
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Deadlines & Calendar</h1>
          <p className="text-sm text-slate-600 mt-1">Never miss a submission or review window.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus /> Add
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card className="border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <CalendarDays className="size-4 text-blue-600" /> {format(month, "MMMM yyyy")}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setMonth((m) => subMonths(m, 1))}>◀</Button>
              <Button variant="outline" onClick={() => setMonth((m) => addMonths(m, 1))}>▶</Button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500">
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map((d) => <div key={d}>{d}</div>)}
          </div>

          <div className="mt-2 grid grid-cols-7 gap-2">
            {monthCells.map((key, idx) => {
              if (!key) return <div key={idx} />;
              const dots = (byDate.get(key) || []).slice(0, 3);
              const isSelected = key === selectedDate;
              return (
                <motion.button
                  key={key}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedDate(key)}
                  className={cn(
                    "rounded-xl border border-slate-200 bg-white px-2 py-2 text-left transition",
                    isSelected && "ring-4 ring-blue-600/10 border-blue-200"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">{Number(key.slice(-2))}</span>
                    <span className="flex gap-1">
                      {dots.map((d) => (
                        <span key={d.id} className={cn("inline-block size-1.5 rounded-full", dotFor(d.type))} />
                      ))}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1">
              <span className="size-2 rounded-full bg-red-600" /> Due
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1">
              <span className="size-2 rounded-full bg-amber-500" /> Review
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1">
              <span className="size-2 rounded-full bg-green-600" /> Event
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1">
              <span className="size-2 rounded-full bg-blue-600" /> Personal
            </span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Card className="border-slate-200 p-4">
              <div className="text-sm font-semibold text-slate-900">Upcoming Deadlines</div>
              <div className="mt-3 space-y-3">
                {upcoming.map((d, i) => {
                  const days = daysUntil(d.date);
                  const u = urgencyLabel(days);
                  return (
                    <motion.div
                      key={d.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="rounded-2xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={cn("size-2 rounded-full", dotFor(d.type))} />
                            <div className="truncate font-semibold text-slate-900">{d.title}</div>
                          </div>
                          <div className="mt-1 text-xs text-slate-500">Due: {new Date(d.date + "T00:00:00").toLocaleDateString()}</div>
                        </div>
                        <span className={cn("rounded-full px-2 py-1 text-[10px] font-bold", u.cls)}>{u.label}</span>
                      </div>
                    </motion.div>
                  );
                })}
                {upcoming.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                    No upcoming deadlines.
                  </div>
                ) : null}
              </div>
            </Card>

            <Card className="border-slate-200 p-4">
              <div className="text-sm font-semibold text-slate-900">Quick Add</div>
              <div className="mt-3 space-y-3">
                <Input value={qaTitle} onChange={(e) => setQaTitle(e.target.value)} placeholder="Title" />
                <div className="grid grid-cols-2 gap-2">
                  <Input value={qaDate} onChange={(e) => setQaDate(e.target.value)} placeholder="yyyy-MM-dd" />
                  <select
                    className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm"
                    value={qaType}
                    onChange={(e) => setQaType(e.target.value as any)}
                  >
                    <option value="submission">Submission</option>
                    <option value="review">Review</option>
                    <option value="event">Event</option>
                    <option value="personal">Personal</option>
                  </select>
                </div>
                <Button onClick={quickAdd} className="bg-blue-600 hover:bg-blue-700 w-full">
                  Add
                </Button>
              </div>
            </Card>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="border-slate-200 p-5">
            <div className="text-sm font-semibold text-slate-900">Selected Day</div>
            <div className="mt-1 text-xs text-slate-500">{new Date(selectedDate + "T00:00:00").toLocaleDateString()}</div>
            <div className="mt-4 space-y-2">
              {selected.map((d) => (
                <div key={d.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={cn("size-2 rounded-full", dotFor(d.type))} />
                      <div className="truncate font-semibold text-slate-900">{d.title}</div>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">{d.type}</div>
                  </div>
                  <Button variant="outline" size="icon" aria-label="Delete" onClick={() => setItems((p) => p.filter((x) => x.id !== d.id))}>
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))}
              {selected.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                  No items for this day.
                </div>
              ) : null}
            </div>
          </Card>

          <Card className="border-slate-200 p-5">
            <div className="text-sm font-semibold text-slate-900">Full Timeline</div>
            <div className="mt-4 space-y-2">
              {timeline.slice(0, 10).map((d) => (
                <div key={d.id} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className={cn("mt-1 size-2 rounded-full", dotFor(d.type))} />
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900">{d.title}</div>
                    <div className="text-xs text-slate-500">{new Date(d.date + "T00:00:00").toLocaleDateString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

