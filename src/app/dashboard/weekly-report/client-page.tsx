"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

function weekRange(d: Date) {
  const start = new Date(d);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - start.getDay());
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

function fmt(d: Date) {
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export default function WeeklyReportClient() {
  const [cursor, setCursor] = useState(() => new Date());
  const [dash, setDash] = useState<any>(null);
  const [feedback, setFeedback] = useState<any[]>([]);

  const { start, end } = useMemo(() => weekRange(cursor), [cursor]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const [dashRes, fbRes] = await Promise.all([
          fetch("/api/dashboard", { cache: "no-store" }),
          fetch("/api/feedback", { cache: "no-store" }),
        ]);
        if (!mounted) return;
        if (dashRes.ok) setDash(await dashRes.json());
        if (fbRes.ok) setFeedback(await fbRes.json());
      } catch {
        if (!mounted) return;
        setDash(null);
        setFeedback([]);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [start.getTime()]);

  const report = useMemo(() => {
    const recentProjects = dash?.recentProjects || [];
    const submitted = (recentProjects || []).filter((p: any) => {
      const t = new Date(p.createdAt).getTime();
      return t >= start.getTime() && t <= end.getTime();
    }).length;

    const approvals = 0; // UI-first placeholder
    const fbThisWeek = (feedback || []).filter((f: any) => {
      const t = new Date(f.createdAt).getTime();
      return t >= start.getTime() && t <= end.getTime();
    });
    const avgRating =
      fbThisWeek.length === 0
        ? 0
        : Number(
            (
              fbThisWeek.reduce((acc: number, f: any) => acc + (f.rating || 0), 0) / fbThisWeek.length
            ).toFixed(1)
          );

    const skillsUsed = (() => {
      const s = new Set<string>();
      for (const p of recentProjects) {
        try {
          (JSON.parse(p.techStack || "[]") as string[]).forEach((t: string) => s.add(t));
        } catch {}
      }
      return [...s].slice(0, 6);
    })();

    const activityScore = Math.min(100, submitted * 20 + fbThisWeek.length * 10 + skillsUsed.length * 5 + (dash?.totalLikes || 0));
    return { submitted, approvals, fbCount: fbThisWeek.length, avgRating, skillsUsed, activityScore };
  }, [dash, feedback, start, end]);

  const copyText = async () => {
    const text = [
      "WEEKLY PROGRESS REPORT",
      `Week: ${fmt(start)} - ${fmt(end)}`,
      `Projects Submitted: ${report.submitted}`,
      `Projects Approved: ${report.approvals}`,
      `Feedback Received: ${report.fbCount} (avg ⭐ ${report.avgRating})`,
      `Skills Used: ${report.skillsUsed.join(", ") || "—"}`,
      `Activity Score: ${report.activityScore}/100`,
    ].join("\n");
    await navigator.clipboard.writeText(text);
    toast.success("Copied report text.");
  };

  const downloadText = () => {
    const blob = new Blob(
      [
        `WEEKLY PROGRESS REPORT\nWeek: ${fmt(start)} - ${fmt(end)}\n\nProjects Submitted: ${report.submitted}\nProjects Approved: ${report.approvals}\nFeedback Received: ${report.fbCount} (avg ${report.avgRating})\nSkills Used: ${report.skillsUsed.join(", ") || "—"}\n\nActivity Score: ${report.activityScore}/100\n`,
      ],
      { type: "text/plain" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `weekly-report-${start.toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded report.");
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-bold text-slate-900 tracking-tight">Weekly Report Generator</div>
          <div className="mt-1 text-sm text-slate-600">Auto-generate a shareable progress summary.</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setCursor((d) => new Date(d.getTime() - 7 * 24 * 60 * 60 * 1000))}>
            &lt; Prev
          </Button>
          <Button variant="outline" onClick={() => setCursor(new Date())}>This Week</Button>
          <Button variant="outline" onClick={() => setCursor((d) => new Date(d.getTime() + 7 * 24 * 60 * 60 * 1000))}>
            Next &gt;
          </Button>
        </div>
      </div>

      <Card className="border-slate-200 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-semibold text-slate-900">
            Week of: <span className="font-bold">{fmt(start)}</span> — {fmt(end)}
          </div>
          <Badge variant="outline" className="border-slate-200 text-slate-600">Preview</Badge>
        </div>

        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 font-mono text-sm text-slate-800 whitespace-pre-wrap">
{`WEEKLY PROGRESS REPORT
Week: ${fmt(start)} - ${fmt(end)}

Projects Submitted: ${report.submitted}
Projects Approved: ${report.approvals}
Feedback Received: ${report.fbCount} (avg ⭐ ${report.avgRating})
Skills Used: ${report.skillsUsed.join(", ") || "—"}

Activity Score: ${report.activityScore}/100`}
        </div>
      </Card>

      <Card className="border-slate-200 p-5">
        <div className="text-sm font-semibold text-slate-900">Actions</div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={downloadText} className="bg-blue-600 hover:bg-blue-700">Download (text)</Button>
          <Button variant="outline" onClick={copyText}>Copy Text</Button>
          <Button variant="outline" onClick={() => toast.message("Share link is a backend feature.")}>Share Link</Button>
          <Button variant="outline" onClick={() => toast.message("Email is a backend feature.")}>Email to Faculty</Button>
          <Button variant="outline" onClick={() => toast.message("Submit-to-portal is a backend feature.")}>Submit to Portal</Button>
        </div>
      </Card>
    </div>
  );
}

