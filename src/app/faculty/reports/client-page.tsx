"use client";

import { useEffect, useMemo, useState } from "react";
import { FileDown, Download, BarChart3, GraduationCap, FileText, Calendar, Trophy, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type ExploreProject = {
  id: string;
  title: string;
  status: string;
  createdAt: string;
  student: { id: string; name: string; usn: string; department: string };
};

function toCsv(rows: Array<Record<string, any>>) {
  if (rows.length === 0) return "";
  const cols = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const esc = (v: any) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

function download(filename: string, content: string, mime = "text/csv") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function FacultyReportsClient({ facultyId }: { facultyId: string }) {
  const [items, setItems] = useState<ExploreProject[]>([]);
  const [title, setTitle] = useState("Semester End Report");
  const [dept, setDept] = useState("All Departments");
  const [format, setFormat] = useState<"csv">("csv");
  const [include, setInclude] = useState({
    projectStats: true,
    studentPerformance: true,
    facultyReviews: true,
    gradeDistribution: true,
  });

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch(`/api/explore?userId=${encodeURIComponent(facultyId)}&sort=latest`, { cache: "no-store" });
        const json = await res.json();
        if (!mounted) return;
        setItems(json || []);
      } catch {
        if (!mounted) return;
        setItems([]);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [facultyId]);

  const departments = useMemo(
    () => ["All Departments", ...Array.from(new Set(items.map((p) => p.student?.department).filter(Boolean))).sort()],
    [items]
  );

  const filtered = useMemo(() => {
    if (dept === "All Departments") return items;
    return items.filter((p) => p.student?.department === dept);
  }, [items, dept]);

  const quick = [
    { icon: BarChart3, title: "Project Summary", desc: "All project status & metrics", key: "projectSummary" as const },
    { icon: GraduationCap, title: "Student Performance", desc: "All student progress", key: "studentPerformance" as const },
    { icon: FileText, title: "Review Summary", desc: "All reviews stats", key: "reviewSummary" as const },
    { icon: Calendar, title: "Timeline Report", desc: "Monthly submission activity", key: "timeline" as const },
    { icon: Trophy, title: "Top Performers", desc: "Best ranked students", key: "top" as const },
    { icon: AlertTriangle, title: "At Risk Students", desc: "Low/no progress students", key: "risk" as const },
  ];

  const generateQuick = (key: string) => {
    if (format !== "csv") return;
    if (key === "projectSummary") {
      download("project-summary.csv", toCsv(filtered.map((p) => ({ id: p.id, title: p.title, status: p.status, student: p.student?.name, dept: p.student?.department, usn: p.student?.usn }))));
      return;
    }
    if (key === "studentPerformance") {
      const by = new Map<string, { student: string; usn: string; dept: string; projects: number; approved: number }>();
      for (const p of filtered) {
        const id = p.student?.id;
        if (!id) continue;
        const cur = by.get(id) || { student: p.student.name, usn: p.student.usn, dept: p.student.department, projects: 0, approved: 0 };
        cur.projects += 1;
        if (["Approved", "approved"].includes(p.status)) cur.approved += 1;
        by.set(id, cur);
      }
      download("student-performance.csv", toCsv([...by.values()]));
      return;
    }
    download(`${key}.csv`, toCsv(filtered.map((p) => ({ id: p.id, title: p.title, status: p.status }))));
  };

  const generateCustom = () => {
    const rows: Record<string, any>[] = [];
    if (include.projectStats) rows.push(...filtered.map((p) => ({ section: "project", id: p.id, title: p.title, status: p.status, student: p.student?.name, dept: p.student?.department })));
    if (include.studentPerformance) {
      const by = new Map<string, { section: string; student: string; usn: string; dept: string; projects: number; approved: number }>();
      for (const p of filtered) {
        const id = p.student?.id;
        if (!id) continue;
        const cur = by.get(id) || { section: "student", student: p.student.name, usn: p.student.usn, dept: p.student.department, projects: 0, approved: 0 };
        cur.projects += 1;
        if (["Approved", "approved"].includes(p.status)) cur.approved += 1;
        by.set(id, cur);
      }
      rows.push(...by.values());
    }
    download(`${title.replaceAll(" ", "-").toLowerCase()}.csv`, toCsv(rows));
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="text-2xl font-semibold tracking-tight text-slate-900">Reports & Exports</div>
        <div className="mt-1 text-sm text-slate-600">Generate and download department reports</div>
      </div>

      <Card className="border-slate-200 p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-semibold text-slate-900">Quick Reports</div>
          <Badge variant="outline" className="border-slate-200 text-slate-600">{filtered.length} projects</Badge>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quick.map((q) => (
            <Card key={q.key} className="border-slate-200 p-5 transition hover:-translate-y-0.5 hover:shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    <q.icon className="size-4 text-blue-600" /> {q.title}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">{q.desc}</div>
                </div>
                <Button variant="outline" size="icon" onClick={() => generateQuick(q.key)} aria-label="Generate">
                  <Download className="size-4" />
                </Button>
              </div>
              <div className="mt-4">
                <Button onClick={() => generateQuick(q.key)} className="w-full bg-blue-600 hover:bg-blue-700">
                  <FileDown /> Generate
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Card className="border-slate-200 p-5">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-slate-900">Custom Report Builder</div>
          <Badge variant="secondary" className="bg-slate-100 text-slate-700">CSV only</Badge>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <div className="text-sm font-semibold text-slate-900">Report Title</div>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-2">
            <div className="text-sm font-semibold text-slate-900">Department</div>
            <select className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm" value={dept} onChange={(e) => setDept(e.target.value)}>
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-sm font-semibold text-slate-900">Include</div>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {[
              { key: "projectStats", label: "Project Statistics" },
              { key: "studentPerformance", label: "Student Performance" },
              { key: "facultyReviews", label: "Faculty Reviews" },
              { key: "gradeDistribution", label: "Grade Distribution" },
            ].map((x) => (
              <label key={x.key} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                <input
                  type="checkbox"
                  checked={(include as any)[x.key]}
                  onChange={(e) => setInclude((p) => ({ ...p, [x.key]: e.target.checked }))}
                />
                {x.label}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <div className="text-sm font-semibold text-slate-900">Export Format</div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button variant={format === "csv" ? "default" : "outline"} className={format === "csv" ? "bg-blue-600 hover:bg-blue-700" : ""} onClick={() => setFormat("csv")}>
              📋 CSV
            </Button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <Button variant="outline" onClick={() => download("projects.csv", toCsv(filtered))}>Generate (Raw)</Button>
          <Button onClick={generateCustom} className="bg-blue-600 hover:bg-blue-700">
            <FileDown /> Generate Report
          </Button>
        </div>
      </Card>
    </div>
  );
}

