"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type FacultyAnalytics = {
  totalReviews: number;
  completed: number;
  avgRating: number;
  totalStudents: number;
  reviewActivity: { approved: number; rejected: number; resubmit: number; pending: number };
  studentProgressByDepartment: Array<{ department: string; completionRate: number }>;
  monthlyReviewsTrend: Array<{ month: string; count: number }>;
};

export default function FacultyAnalyticsClient() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<FacultyAnalytics | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/analytics", { cache: "no-store" });
        const json = await res.json();
        if (!mounted) return;
        setData(json);
      } catch {
        if (!mounted) return;
        setData(null);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <div className="text-2xl font-semibold tracking-tight text-slate-900">Analytics</div>
        <div className="mt-1 text-sm text-slate-600">Track your review performance & student progress</div>
      </div>

      {loading ? (
        <div className="grid gap-4 lg:grid-cols-4">
          <Card className="border-slate-200 p-5"><Skeleton className="h-14 w-full" /></Card>
          <Card className="border-slate-200 p-5"><Skeleton className="h-14 w-full" /></Card>
          <Card className="border-slate-200 p-5"><Skeleton className="h-14 w-full" /></Card>
          <Card className="border-slate-200 p-5"><Skeleton className="h-14 w-full" /></Card>
        </div>
      ) : data ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total Reviews", value: data.totalReviews, pill: "bg-blue-50 text-blue-700 border-blue-200" },
              { label: "Done", value: data.completed, pill: "bg-green-50 text-green-700 border-green-200" },
              { label: "Avg Rating", value: data.avgRating.toFixed(1), pill: "bg-amber-50 text-amber-700 border-amber-200" },
              { label: "Students", value: data.totalStudents, pill: "bg-slate-50 text-slate-700 border-slate-200" },
            ].map((s) => (
              <Card key={s.label} className="border-slate-200 p-5">
                <div className="text-xs font-medium text-slate-500">{s.label}</div>
                <div className="mt-2 flex items-end justify-between">
                  <div className="text-2xl font-semibold text-slate-900">{s.value}</div>
                  <Badge variant="outline" className={cn("border", s.pill)}>Live</Badge>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="border-slate-200 p-5">
              <div className="text-sm font-semibold text-slate-900">Review Activity (This Month)</div>
              <div className="mt-4 space-y-3">
                {[
                  { label: "Approved", value: data.reviewActivity.approved, color: "bg-green-600" },
                  { label: "Rejected", value: data.reviewActivity.rejected, color: "bg-red-600" },
                  { label: "Resubmit", value: data.reviewActivity.resubmit, color: "bg-amber-500" },
                  { label: "Pending", value: data.reviewActivity.pending, color: "bg-blue-600" },
                ].map((r) => {
                  const max = Math.max(1, ...Object.values(data.reviewActivity));
                  const pct = Math.round((r.value / max) * 100);
                  return (
                    <div key={r.label}>
                      <div className="flex items-center justify-between text-sm">
                        <div className="text-slate-700">{r.label}</div>
                        <div className="font-semibold text-slate-900">{r.value}</div>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-slate-100">
                        <div className={cn("h-2 rounded-full transition-all", r.color)} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="border-slate-200 p-5">
              <div className="text-sm font-semibold text-slate-900">Student Progress by Department</div>
              <div className="mt-4 space-y-3">
                {data.studentProgressByDepartment.map((d) => {
                  const pct = Math.max(0, Math.min(100, d.completionRate));
                  const color =
                    pct >= 90 ? "bg-green-600" : pct >= 80 ? "bg-blue-600" : pct >= 70 ? "bg-amber-500" : "bg-red-600";
                  return (
                    <div key={d.department}>
                      <div className="flex items-center justify-between text-sm">
                        <div className="text-slate-700">{d.department}</div>
                        <div className="font-semibold text-slate-900">{pct}%</div>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-slate-100">
                        <div className={cn("h-2 rounded-full transition-all", color)} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          <Card className="border-slate-200 p-5">
            <div className="text-sm font-semibold text-slate-900">Monthly Reviews Trend</div>
            <div className="mt-4 grid grid-cols-10 gap-2 items-end">
              {data.monthlyReviewsTrend.map((m) => {
                const max = Math.max(1, ...data.monthlyReviewsTrend.map((x) => x.count));
                const h = Math.round((m.count / max) * 100);
                return (
                  <div key={m.month} className="flex flex-col items-center gap-2">
                    <div className="w-full rounded-md bg-blue-600/15">
                      <div className="w-full rounded-md bg-gradient-to-b from-blue-600 to-cyan-500" style={{ height: `${Math.max(10, h)}px` }} />
                    </div>
                    <div className="text-[10px] font-medium text-slate-500">{m.month}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        </>
      ) : (
        <Card className="border-slate-200 p-10 text-center text-sm text-slate-600">
          Analytics unavailable.
        </Card>
      )}
    </div>
  );
}
