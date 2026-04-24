"use client";

import { useEffect, useMemo, useState } from "react";
import { addMonths, endOfMonth, format, isSameDay, isSameMonth, startOfMonth, subMonths } from "date-fns";
import { Calendar as CalendarIcon, Clock, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type CalendarItemType = "submission" | "review" | "event" | "holiday";

type CalendarItem = {
  id: string;
  type: CalendarItemType;
  title: string;
  date: string; // yyyy-MM-dd
  time?: string; // HH:mm
  notes?: string;
};

const LS_KEY = "ph.faculty.calendar.v1";

function dotColor(type: CalendarItemType) {
  if (type === "submission") return "bg-red-600";
  if (type === "review") return "bg-blue-600";
  if (type === "event") return "bg-green-600";
  return "bg-slate-300";
}

export default function FacultyCalendarClient() {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [items, setItems] = useState<CalendarItem[]>([]);
  const [selected, setSelected] = useState(() => new Date());

  const [open, setOpen] = useState(false);
  const [type, setType] = useState<CalendarItemType>("submission");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => format(new Date(), "yyyy-MM-dd"));
  const [time, setTime] = useState("11:59");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const days = useMemo(() => {
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    const startWeekday = start.getDay(); // 0 Sun
    const total = end.getDate();
    const cells: Array<Date | null> = [];
    for (let i = 0; i < startWeekday; i++) cells.push(null);
    for (let d = 1; d <= total; d++) cells.push(new Date(start.getFullYear(), start.getMonth(), d));
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [month]);

  const selectedItems = useMemo(() => {
    const key = format(selected, "yyyy-MM-dd");
    return items
      .filter((i) => i.date === key)
      .sort((a, b) => (a.time || "").localeCompare(b.time || ""));
  }, [items, selected]);

  const upcoming = useMemo(() => {
    const nowKey = format(new Date(), "yyyy-MM-dd");
    return [...items]
      .filter((i) => i.date >= nowKey)
      .sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")))
      .slice(0, 6);
  }, [items]);

  const create = () => {
    const id = crypto.randomUUID?.() || String(Date.now());
    setItems((prev) => [
      ...prev,
      { id, type, title: title.trim() || "Untitled", date, time: time || undefined, notes: notes.trim() || undefined },
    ]);
    setOpen(false);
    setTitle("");
    setNotes("");
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="text-2xl font-semibold tracking-tight text-slate-900">Calendar & Deadlines</div>
        <div className="mt-1 text-sm text-slate-600">Track submission deadlines and review schedules</div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
        <Card className="border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => setMonth((m) => subMonths(m, 1))}>
              ◀
            </Button>
            <div className="text-sm font-semibold text-slate-900">{format(month, "MMMM yyyy")}</div>
            <Button variant="outline" onClick={() => setMonth((m) => addMonths(m, 1))}>
              ▶
            </Button>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-7 gap-2">
            {days.map((d, idx) => {
              if (!d) return <div key={idx} />;
              const dayKey = format(d, "yyyy-MM-dd");
              const dayItems = items.filter((i) => i.date === dayKey);
              const isToday = isSameDay(d, new Date());
              const isSel = isSameDay(d, selected);

              return (
                <button
                  key={dayKey}
                  type="button"
                  onClick={() => setSelected(d)}
                  className={cn(
                    "rounded-xl border px-2 py-2 text-sm transition",
                    isSameMonth(d, month) ? "border-slate-200 bg-white text-slate-900" : "border-transparent bg-transparent text-slate-400",
                    isSel && "ring-4 ring-blue-600/10 border-blue-200",
                    isToday && "ring-2 ring-blue-600/30"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{d.getDate()}</span>
                    <span className="flex gap-1">
                      {dayItems.slice(0, 3).map((i) => (
                        <span key={i.id} className={cn("inline-block size-1.5 rounded-full", dotColor(i.type))} />
                      ))}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
            <div className="font-semibold text-slate-900">Legends</div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-red-600" /> Deadline</div>
              <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-blue-600" /> Review</div>
              <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-green-600" /> Event</div>
              <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-slate-300" /> Holiday</div>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-900">Today’s Schedule</div>
                <div className="text-xs text-slate-500">{format(selected, "PPP")}</div>
              </div>
              <Button onClick={() => setOpen(true)} className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                <Plus /> Add
              </Button>
            </div>

            <div className="mt-4 space-y-3">
              {selectedItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                  No items for this day.
                </div>
              ) : (
                selectedItems.map((i) => (
                  <div key={i.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={cn("inline-block size-2 rounded-full", dotColor(i.type))} />
                          <div className="truncate text-sm font-semibold text-slate-900">{i.title}</div>
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                          <Clock className="size-3" /> {i.time || "—"}
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => setItems((prev) => prev.filter((x) => x.id !== i.id))}
                      >
                        Remove
                      </Button>
                    </div>
                    {i.notes ? <div className="mt-2 text-sm text-slate-700">{i.notes}</div> : null}
                  </div>
                ))
              )}
            </div>
          </Card>

          <Card className="border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-900">Upcoming Deadlines</div>
                <div className="text-xs text-slate-500">Nearest first</div>
              </div>
              <CalendarIcon className="size-4 text-slate-500" />
            </div>

            <div className="mt-4 space-y-3">
              {upcoming.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                  No upcoming items.
                </div>
              ) : (
                upcoming.map((i) => {
                  const daysLeft = Math.max(0, Math.floor((new Date(i.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
                  const urgency = daysLeft < 3 ? "text-red-700" : daysLeft < 7 ? "text-amber-700" : "text-green-700";
                  return (
                    <div key={i.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <div className="min-w-0">
                          <div className="truncate font-semibold text-slate-900">{i.title}</div>
                          <div className="mt-1 text-xs text-slate-500">{format(new Date(i.date), "PPP")}</div>
                        </div>
                        <div className={cn("text-xs font-semibold", urgency)}>{daysLeft} days</div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </Card>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Add Deadline / Event</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-sm font-semibold text-slate-900">Type</div>
                <select
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                >
                  <option value="submission">Submission Deadline</option>
                  <option value="review">Review Deadline</option>
                  <option value="event">Event</option>
                  <option value="holiday">Holiday</option>
                </select>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-semibold text-slate-900">Time</div>
                <Input value={time} onChange={(e) => setTime(e.target.value)} placeholder="11:59" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Title</div>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Final Project Submission" />
            </div>
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Date</div>
              <Input value={date} onChange={(e) => setDate(e.target.value)} placeholder="yyyy-MM-dd" />
            </div>
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Notes</div>
              <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional notes…" className="min-h-[110px]" />
            </div>

            <div className="flex items-center justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={create} className="bg-blue-600 hover:bg-blue-700">Create</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

