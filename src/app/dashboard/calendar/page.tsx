"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  Dot,
} from "lucide-react";

/* ─── Types ─── */
interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  color: string;
}

/* ─── Sample Events ─── */
const sampleEvents: CalendarEvent[] = [
  { id: "1", title: "Project Submission Deadline", date: "2025-04-15", color: "bg-red-400" },
  { id: "2", title: "Mid-Semester Review", date: "2025-04-18", color: "bg-amber-400" },
  { id: "3", title: "Hackathon Registration", date: "2025-04-20", color: "bg-violet-400" },
  { id: "4", title: "Guest Lecture - AI/ML", date: "2025-04-22", color: "bg-cyan-400" },
  { id: "5", title: "Team Meeting - CodeCrafters", date: "2025-04-25", color: "bg-emerald-400" },
  { id: "6", title: "Project Presentation", date: "2025-04-28", color: "bg-rose-400" },
  { id: "7", title: "Semester End Exam Begins", date: "2025-05-01", color: "bg-red-400" },
  { id: "8", title: "Result Announcement", date: "2025-05-15", color: "bg-amber-400" },
  { id: "9", title: "Industry Visit - TCS", date: "2025-04-12", color: "bg-blue-400" },
  { id: "10", title: "Workshop: Cloud Computing", date: "2025-04-30", color: "bg-violet-400" },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/* ─── Main Page ─── */
export default function CalendarPage() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
  );

  // Build calendar grid
  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    const days: { date: number; month: "prev" | "current" | "next"; fullDate: string }[] = [];

    // Previous month trailing days
    for (let i = firstDay - 1; i >= 0; i--) {
      const date = daysInPrevMonth - i;
      const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
      days.push({
        date,
        month: "prev",
        fullDate: `${prevYear}-${String(prevMonth + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}`,
      });
    }

    // Current month days
    for (let date = 1; date <= daysInMonth; date++) {
      days.push({
        date,
        month: "current",
        fullDate: `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}`,
      });
    }

    // Next month leading days
    const remaining = 42 - days.length;
    for (let date = 1; date <= remaining; date++) {
      const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
      const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
      days.push({
        date,
        month: "next",
        fullDate: `${nextYear}-${String(nextMonth + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}`,
      });
    }

    return days;
  }, [currentMonth, currentYear]);

  // Event lookup map
  const eventMap = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    sampleEvents.forEach((event) => {
      if (!map[event.date]) map[event.date] = [];
      map[event.date].push(event);
    });
    return map;
  }, []);

  // Upcoming events
  const upcomingEvents = useMemo(() => {
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    return sampleEvents
      .filter((e) => e.date >= todayStr)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 8);
  }, []);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const isToday = (fullDate: string) => {
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    return fullDate === todayStr;
  };

  const eventsForSelectedDate = selectedDate ? eventMap[selectedDate] || [] : [];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white">Calendar & Deadlines</h1>
        <p className="text-sm text-white/40 mt-1">
          Track important dates, deadlines, and upcoming events
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-2 glass-card rounded-2xl p-6"
        >
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={prevMonth}
              className="flex items-center justify-center w-9 h-9 rounded-xl text-white/40 hover:text-white/70 hover:bg-white/[0.06] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-semibold text-white/90">
              {MONTHS[currentMonth]} {currentYear}
            </h2>
            <button
              onClick={nextMonth}
              className="flex items-center justify-center w-9 h-9 rounded-xl text-white/40 hover:text-white/70 hover:bg-white/[0.06] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {DAYS.map((day) => (
              <div
                key={day}
                className="text-center text-[11px] font-semibold text-white/25 py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, index) => {
              const events = eventMap[day.fullDate] || [];
              const isSelected = selectedDate === day.fullDate;
              const isTodayDate = isToday(day.fullDate);
              const isCurrentMonth = day.month === "current";

              return (
                <button
                  key={index}
                  onClick={() => setSelectedDate(day.fullDate)}
                  className={`relative flex flex-col items-center justify-center h-11 rounded-xl text-sm transition-all duration-200 ${
                    !isCurrentMonth
                      ? "text-white/10"
                      : isSelected
                        ? "bg-violet-500/20 text-white border border-violet-500/30"
                        : isTodayDate
                          ? "bg-violet-500/10 text-violet-300 border border-violet-500/20"
                          : "text-white/50 hover:bg-white/[0.04] hover:text-white/70"
                  }`}
                >
                  <span className="text-xs">{day.date}</span>
                  {events.length > 0 && isCurrentMonth && (
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {events.slice(0, 3).map((event, i) => (
                        <span
                          key={i}
                          className={`w-1 h-1 rounded-full ${event.color}`}
                        />
                      ))}
                    </div>
                  )}
                  {isTodayDate && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-violet-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Date Events */}
          {selectedDate && eventsForSelectedDate.length > 0 && (
            <div className="mt-5 pt-4 border-t border-white/[0.06]">
              <p className="text-xs text-white/30 mb-3 font-medium">
                Events on{" "}
                {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <div className="space-y-2">
                {eventsForSelectedDate.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                  >
                    <span className={`w-2 h-2 rounded-full ${event.color} shrink-0`} />
                    <span className="text-sm text-white/60">{event.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedDate && eventsForSelectedDate.length === 0 && (
            <div className="mt-5 pt-4 border-t border-white/[0.06] text-center">
              <p className="text-xs text-white/20">
                No events on {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </p>
            </div>
          )}
        </motion.div>

        {/* Upcoming Events Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="glass-card rounded-2xl p-6"
        >
          <h2 className="text-sm font-semibold text-white/60 flex items-center gap-2 mb-5">
            <Clock className="w-4 h-4 text-violet-400" />
            Upcoming Events
          </h2>
          <div className="space-y-3 max-h-[480px] overflow-y-auto">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event) => {
                const eventDate = new Date(event.date + "T00:00:00");
                const isSelected = selectedDate === event.date;
                return (
                  <button
                    key={event.id}
                    onClick={() => {
                      const d = new Date(event.date + "T00:00:00");
                      setCurrentMonth(d.getMonth());
                      setCurrentYear(d.getFullYear());
                      setSelectedDate(event.date);
                    }}
                    className={`w-full text-left flex items-start gap-3 p-3 rounded-xl transition-all duration-200 ${
                      isSelected
                        ? "bg-violet-500/10 border border-violet-500/20"
                        : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${event.color} shrink-0 mt-1.5`} />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white/70 truncate">
                        {event.title}
                      </p>
                      <p className="text-[10px] text-white/25 mt-0.5">
                        {eventDate.toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </button>
                );
              })
            ) : (
              <p className="text-xs text-white/20 text-center py-8">
                No upcoming events
              </p>
            )}
          </div>

          {/* Legend */}
          <div className="mt-5 pt-4 border-t border-white/[0.06]">
            <p className="text-[10px] text-white/20 mb-2 font-medium uppercase tracking-wider">
              Color Legend
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { color: "bg-red-400", label: "Deadline" },
                { color: "bg-amber-400", label: "Exam" },
                { color: "bg-violet-400", label: "Event" },
                { color: "bg-cyan-400", label: "Lecture" },
                { color: "bg-emerald-400", label: "Meeting" },
                { color: "bg-blue-400", label: "Visit" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${item.color}`} />
                  <span className="text-[10px] text-white/30">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
