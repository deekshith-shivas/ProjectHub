"use client";

import { useEffect, useMemo, useState } from "react";
import { Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

type Row = {
  id: string;
  title: string;
  status: string;
  student: { id: string; name: string; department: string };
};

export default function FacultyDepartmentClient({ facultyId }: { facultyId: string }) {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/explore?userId=${encodeURIComponent(facultyId)}&sort=latest`, { cache: "no-store" });
        const json = await res.json();
        if (!mounted) return;
        setRows(json || []);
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

  const dept = useMemo(() => {
    const first = rows.find((r) => r.student?.department)?.student?.department;
    return first || "Department";
  }, [rows]);

  const stats = useMemo(() => {
    const students = new Set(rows.map((r) => r.student?.id).filter(Boolean));
    const totalStudents = students.size;
    const totalProjects = rows.length;
    const approved = rows.filter((r) => ["Approved", "approved"].includes(r.status)).length;
    const avgRating = 3.8; // placeholder until we have per-dept rating aggregation
    return { totalStudents, totalProjects, approved, avgRating };
  }, [rows]);

  const topStudents = useMemo(() => {
    const byStudent = new Map<string, { name: string; dept: string; total: number; approved: number }>();
    for (const r of rows) {
      const id = r.student?.id;
      if (!id) continue;
      const cur = byStudent.get(id) || { name: r.student.name, dept: r.student.department, total: 0, approved: 0 };
      cur.total += 1;
      if (["Approved", "approved"].includes(r.status)) cur.approved += 1;
      byStudent.set(id, cur);
    }
    return [...byStudent.values()]
      .sort((a, b) => b.approved - a.approved || b.total - a.total)
      .slice(0, 5);
  }, [rows]);

  return (
    <div className="space-y-5">
      <div>
        <div className="text-2xl font-semibold tracking-tight text-slate-900">Department Overview</div>
        <div className="mt-1 text-sm text-slate-600">{dept} Department Performance</div>
      </div>

      {loading ? (
        <Card className="border-slate-200 p-10"><Skeleton className="h-24 w-full" /></Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Students", value: stats.totalStudents, pill: "bg-slate-50 text-slate-700 border-slate-200" },
              { label: "Projects", value: stats.totalProjects, pill: "bg-blue-50 text-blue-700 border-blue-200" },
              { label: "Approved", value: stats.approved, pill: "bg-green-50 text-green-700 border-green-200" },
              { label: "Avg Rating", value: stats.avgRating, pill: "bg-amber-50 text-amber-700 border-amber-200" },
            ].map((s) => (
              <Card key={s.label} className="border-slate-200 p-5">
                <div className="text-xs font-medium text-slate-500">{s.label}</div>
                <div className="mt-2 flex items-end justify-between">
                  <div className="text-2xl font-semibold text-slate-900">{s.value}</div>
                  <Badge variant="outline" className={`border ${s.pill}`}>Live</Badge>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-slate-900">Faculty Performance Leaderboard</div>
                <Building2 className="size-4 text-slate-500" />
              </div>
              <div className="mt-4 rounded-2xl border border-slate-200 overflow-hidden">
                <div className="grid grid-cols-5 gap-2 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-500">
                  <div>Rank</div>
                  <div className="col-span-2">Faculty</div>
                  <div>Reviews</div>
                  <div>Time</div>
                </div>
                <div className="divide-y divide-slate-200 bg-white">
                  {/* Placeholder until multi-faculty aggregation exists */}
                  {[
                    { rank: "🥇 1", name: "Dr. Sharma", reviews: 45, time: "1.8d" },
                    { rank: "🥈 2", name: "Prof. Patel", reviews: 38, time: "2.3d" },
                    { rank: "🥉 3", name: "Dr. Verma", reviews: 32, time: "2.5d" },
                  ].map((r) => (
                    <div key={r.rank} className="grid grid-cols-5 gap-2 px-4 py-3 text-sm">
                      <div className="text-slate-700">{r.rank}</div>
                      <div className="col-span-2 font-semibold text-slate-900">{r.name}</div>
                      <div className="text-slate-700">{r.reviews}</div>
                      <div className="text-slate-700">{r.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="border-slate-200 p-5">
              <div className="text-sm font-semibold text-slate-900">Top Performing Students</div>
              <div className="mt-4 space-y-3">
                {topStudents.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600">
                    No students to rank yet.
                  </div>
                ) : (
                  topStudents.map((s, idx) => (
                    <div key={s.name} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-slate-900">
                          {idx === 0 ? "🥇 " : idx === 1 ? "🥈 " : idx === 2 ? "🥉 " : `${idx + 1}. `}
                          {s.name}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                          {s.total} projects · {s.approved} approved
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-slate-100 text-slate-700">⭐ 4.{5 - idx}</Badge>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}

