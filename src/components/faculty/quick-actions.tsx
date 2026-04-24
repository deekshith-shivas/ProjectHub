"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Bolt, Calendar, ClipboardList, FileDown, Megaphone, BookOpen, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FacultyQuickActions() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const actions = useMemo(
    () => [
      { label: "Review Next Project", icon: Bolt, href: "/faculty/review-queue" },
      { label: "Post Announcement", icon: Megaphone, href: "/faculty/announcements" },
      { label: "Set Deadline", icon: Calendar, href: "/faculty/calendar" },
      { label: "Generate Report", icon: FileDown, href: "/faculty/reports" },
      { label: "Share Resource", icon: BookOpen, href: "/faculty/resources" },
      { label: "Grade Project", icon: ClipboardList, href: "/faculty/rubrics" },
    ],
    []
  );

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20"
      >
        <Bolt className="size-4" />
        Quick Actions
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={cn("flex flex-col items-end gap-3", open ? "" : "")}>
        {open ? (
          <div className="w-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Bolt className="size-4 text-blue-600" /> Quick Actions
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                  aria-label="Close"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
            <div className="p-2">
              {actions.map((a) => (
                <button
                  key={a.href}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push(a.href);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <a.icon className="size-4 text-slate-500" />
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "flex size-12 items-center justify-center rounded-full text-white shadow-lg shadow-blue-600/20",
            "bg-gradient-to-r from-blue-600 to-cyan-500 transition",
            open && "rotate-45"
          )}
          aria-label="Toggle quick actions"
        >
          <Bolt className="size-5" />
        </button>
      </div>
    </div>
  );
}

