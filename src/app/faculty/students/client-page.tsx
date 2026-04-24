"use client";

import { useEffect, useMemo, useState } from "react";
import { Eye, GraduationCap, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";

type StudentRow = {
  id: string;
  name: string;
  usn: string;
  department: string;
  year: string;
  skills: string;
  bio: string;
  projects: Array<{ id: string; title: string; status: string }>;
};

export default function FacultyStudentsClient({ facultyId }: { facultyId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<StudentRow[]>([]);

  const [q, setQ] = useState("");
  const [dept, setDept] = useState<string>("All");
  const [year, setYear] = useState<string>("All");

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<StudentRow | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/explore?userId=${encodeURIComponent(facultyId)}&sort=latest`, { cache: "no-store" });
        const projects = (await res.json()) as any[];
        const grouped = new Map<string, StudentRow>();
        for (const p of projects || []) {
          const s = p.student;
          if (!s?.id) continue;
          if (!grouped.has(s.id)) {
            grouped.set(s.id, {
              id: s.id,
              name: s.name,
              usn: s.usn,
              department: s.department,
              year: s.year || "",
              skills: "[]",
              bio: "",
              projects: [],
            });
          }
          grouped.get(s.id)!.projects.push({ id: p.id, title: p.title, status: p.status });
        }
        if (!mounted) return;
        setRows(Array.from(grouped.values()));
      } catch {
        if (!mounted) return;
        setRows([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [facultyId]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const text = `${r.name} ${r.usn} ${r.department} ${r.year}`.toLowerCase();
      if (q.trim() && !text.includes(q.trim().toLowerCase())) return false;
      if (dept !== "All" && r.department !== dept) return false;
      if (year !== "All" && r.year !== year) return false;
      return true;
    });
  }, [rows, q, dept, year]);

  const departments = useMemo(() => ["All", ...Array.from(new Set(rows.map((r) => r.department))).sort()], [rows]);
  const years = useMemo(() => ["All", ...Array.from(new Set(rows.map((r) => r.year).filter(Boolean))).sort()], [rows]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-semibold tracking-tight text-slate-900">My Students</div>
          <div className="mt-1 text-sm text-slate-600">View and manage students under your guidance</div>
        </div>
        <Badge variant="outline" className="w-fit border-slate-200 text-slate-600">
          {filtered.length} total
        </Badge>
      </div>

      <Card className="border-slate-200 p-4">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, ID, dept…" className="pl-10" />
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <select className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm" value={dept} onChange={(e) => setDept(e.target.value)}>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <select className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm" value={year} onChange={(e) => setYear(e.target.value)}>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      <Card className="border-slate-200 overflow-hidden">
        <div className="hidden lg:grid grid-cols-[1.2fr_1fr_0.8fr_0.9fr_0.6fr] gap-3 border-b border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-slate-500">
          <div>Student</div>
          <div>Academic</div>
          <div>Projects</div>
          <div>Progress</div>
          <div className="text-right">Action</div>
        </div>

        <div className="divide-y divide-slate-200 bg-white">
          {loading ? (
            <div className="p-5 space-y-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-600">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <GraduationCap className="size-6" />
              </div>
              <div className="mt-3 font-semibold text-slate-900">No students assigned yet</div>
              <div className="mt-1 text-slate-600">Once projects are assigned to you, students will appear here.</div>
            </div>
          ) : (
            filtered.map((r) => {
              const approved = r.projects.filter((p) => ["Approved", "approved"].includes(p.status)).length;
              const total = r.projects.length;
              const pct = total === 0 ? 0 : Math.round((approved / total) * 100);
              const initials = r.name
                .split(" ")
                .filter(Boolean)
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              return (
                <div key={r.id} className="grid grid-cols-1 gap-3 px-5 py-4 lg:grid-cols-[1.2fr_1fr_0.8fr_0.9fr_0.6fr] lg:items-center">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-semibold">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-slate-900">{r.name}</div>
                      <div className="text-xs text-slate-500">{r.usn}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="bg-slate-100 text-slate-700">{r.department}</Badge>
                    {r.year ? <Badge variant="secondary" className="bg-slate-100 text-slate-700">{r.year}</Badge> : null}
                  </div>
                  <div className="text-sm text-slate-700">{total} projects · {approved} approved</div>
                  <div className="flex items-center gap-3">
                    <Progress value={pct} className="h-2" />
                    <div className="text-xs font-semibold text-slate-600 w-10 text-right">{pct}%</div>
                  </div>
                  <div className="flex justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setActive(r);
                        setOpen(true);
                      }}
                    >
                      <Eye /> View
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Student Profile</DialogTitle>
          </DialogHeader>
          {active ? (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="font-semibold text-slate-900">{active.name}</div>
                <div className="mt-1 text-sm text-slate-600">
                  {active.department}{active.year ? ` · ${active.year}` : ""} · USN: {active.usn}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-slate-900">Projects</div>
                <div className="mt-2 space-y-2">
                  {active.projects.map((p) => (
                    <div key={p.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="min-w-0">
                        <div className="truncate font-medium text-slate-900">{p.title}</div>
                        <div className="mt-1 text-xs text-slate-500">{p.status}</div>
                      </div>
                      <Button variant="link" className="text-blue-600" onClick={() => router.push(`/faculty/review-queue?highlight=${encodeURIComponent(p.id)}`)}>
                        View <span className="sr-only">project</span>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <Button variant="outline" onClick={() => router.push("/faculty/review-queue")}>
                  View All Projects
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    // Future feature
                    alert("Coming soon");
                  }}
                >
                  Send Message
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

