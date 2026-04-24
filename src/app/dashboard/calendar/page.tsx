"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  Dot,
  Calendar as CalendarIcon
} from "lucide-react";
import "../dashboard.css";

/* ─── Types ─── */
interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  color: string;
  dotColor: string;
}

/* ─── Sample Events ─── */
const sampleEvents: CalendarEvent[] = [
  { id: "1", title: "Project Submission Deadline", date: "2025-04-15", color: "bg-red-50 text-red-600 border-red-100", dotColor: "bg-red-500" },
  { id: "2", title: "Mid-Semester Review", date: "2025-04-18", color: "bg-amber-50 text-amber-600 border-amber-100", dotColor: "bg-amber-500" },
  { id: "3", title: "Hackathon Registration", date: "2025-04-20", color: "bg-blue-50 text-blue-600 border-blue-100", dotColor: "bg-blue-500" },
  { id: "4", title: "Guest Lecture - AI/ML", date: "2025-04-22", color: "bg-cyan-50 text-cyan-600 border-cyan-100", dotColor: "bg-cyan-500" },
  { id: "5", title: "Team Meeting - CodeCrafters", date: "2025-04-25", color: "bg-emerald-50 text-emerald-600 border-emerald-100", dotColor: "bg-emerald-500" },
  { id: "6", title: "Project Presentation", date: "2025-04-28", color: "bg-rose-50 text-rose-600 border-rose-100", dotColor: "bg-rose-500" },
  { id: "7", title: "Semester End Exam Begins", date: "2025-05-01", color: "bg-red-50 text-red-600 border-red-100", dotColor: "bg-red-500" },
  { id: "8", title: "Result Announcement", date: "2025-05-15", color: "bg-amber-50 text-amber-600 border-amber-100", dotColor: "bg-amber-500" },
  { id: "9", title: "Industry Visit - TCS", date: "2025-04-12", color: "bg-blue-50 text-blue-600 border-blue-100", dotColor: "bg-blue-500" },
  { id: "10", title: "Workshop: Cloud Computing", date: "2025-04-30", color: "bg-blue-50 text-blue-600 border-blue-100", dotColor: "bg-blue-500" },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function CalendarPage() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
  );

  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
    const days: { date: number; month: "prev" | "current" | "next"; fullDate: string }[] = [];

    for (let i = firstDay - 1; i >= 0; i--) {
      const date = daysInPrevMonth - i;
      const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
      days.push({ date, month: "prev", fullDate: `${prevYear}-${String(prevMonth + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}` });
    }
    for (let date = 1; date <= daysInMonth; date++) {
      days.push({ date, month: "current", fullDate: `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}` });
    }
    const remaining = 42 - days.length;
    for (let date = 1; date <= remaining; date++) {
      const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
      const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
      days.push({ date, month: "next", fullDate: `${nextYear}-${String(nextMonth + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}` });
    }
    return days;
  }, [currentMonth, currentYear]);

  const eventMap = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    sampleEvents.forEach((event) => {
      if (!map[event.date]) map[event.date] = [];
      map[event.date].push(event);
    });
    return map;
  }, []);

  const upcomingEvents = useMemo(() => {
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    return sampleEvents.filter((e) => e.date >= todayStr).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 8);
  }, []);

  const prevMonth = () => { if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear((y) => y - 1); } else { setCurrentMonth((m) => m - 1); } };
  const nextMonth = () => { if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear((y) => y + 1); } else { setCurrentMonth((m) => m + 1); } };
  const isToday = (fullDate: string) => { const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`; return fullDate === todayStr; };

  const eventsForSelectedDate = selectedDate ? eventMap[selectedDate] || [] : [];

  return (
    <div className="ds-container pb-24">
      <div className="ds-header">
        <div>
          <div className="ds-breadcrumb">
            <span>Student Portal</span> <span className="opacity-30">/</span> <span>Academic Calendar</span>
          </div>
          <h1 className="ds-title flex items-center gap-3">
             <CalendarIcon className="w-10 h-10 text-blue-600" /> Institutional Deadlines
          </h1>
          <p className="ds-subtitle">Section 16: Track academic milestones, project submission windows, and faculty review timelines.</p>
        </div>
      </div>

      <div className="ds-grid-12">
        {/* Calendar Grid */}
        <div className="ds-col-8">
           <div className="ds-card p-8 h-full">
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-xl font-black text-slate-900 tracking-tighter">
                   {MONTHS[currentMonth]} {currentYear}
                 </h2>
                 <div className="flex gap-2">
                    <button onClick={prevMonth} className="ds-btn ds-btn-s h-11 w-11 p-0 rounded-xl"><ChevronLeft className="w-5 h-5" /></button>
                    <button onClick={nextMonth} className="ds-btn ds-btn-s h-11 w-11 p-0 rounded-xl"><ChevronRight className="w-5 h-5" /></button>
                 </div>
              </div>

              <div className="grid grid-cols-7 gap-px bg-slate-100 border border-slate-100 rounded-2xl overflow-hidden">
                 {DAYS.map((day) => (
                    <div key={day} className="bg-slate-50 py-3 text-center text-[10px] font-black uppercase tracking-widest text-slate-400">{day}</div>
                 ))}
                 {calendarDays.map((day, i) => {
                    const events = eventMap[day.fullDate] || [];
                    const isSelected = selectedDate === day.fullDate;
                    const isTodayDate = isToday(day.fullDate);
                    const isCurrentMonth = day.month === "current";
                    return (
                       <button 
                          key={i} 
                          onClick={() => setSelectedDate(day.fullDate)}
                          className={`min-h-[100px] p-2 flex flex-col items-start transition-all relative ${isCurrentMonth ? "bg-white" : "bg-slate-50/50 opacity-40"} ${isSelected ? "ring-2 ring-inset ring-blue-600 z-10" : ""}`}
                       >
                          <span className={`text-xs font-black ${isTodayDate ? "text-blue-600 w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center -ml-1 -mt-1" : "text-slate-400"}`}>{day.date}</span>
                          <div className="w-full mt-2 space-y-1">
                             {events.map(e => (
                                <div key={e.id} className={`text-[8px] font-bold px-1.5 py-1 rounded border leading-none truncate ${e.color}`}>{e.title}</div>
                             ))}
                          </div>
                       </button>
                    );
                 })}
              </div>
           </div>
        </div>

        {/* Sidebar */}
        <div className="ds-col-4 space-y-6">
           <div className="ds-card p-6 flex-1 flex flex-col">
              <div className="ds-section-title"><Clock /> Upcoming Signals</div>
              <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                 {upcomingEvents.map(e => (
                    <div key={e.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex items-start gap-4 transition-all hover:border-blue-200">
                       <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${e.dotColor}`} />
                       <div className="min-w-0">
                          <div className="text-xs font-black text-slate-900 leading-tight mb-1 truncate">{e.title}</div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(e.date + "T00:00:00").toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                       </div>
                    </div>
                 ))}
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Ecosystem Legend</div>
                 <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500" /> <span className="text-[10px] font-bold text-slate-500">Deadline</span></div>
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500" /> <span className="text-[10px] font-bold text-slate-500">Exam</span></div>
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> <span className="text-[10px] font-bold text-slate-500">Event</span></div>
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-cyan-500" /> <span className="text-[10px] font-bold text-slate-500">Lecture</span></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
