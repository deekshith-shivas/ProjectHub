"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";

type FeedbackRow = {
  id: string;
  projectId: string;
  projectTitle: string;
  studentName?: string;
  department?: string;
  rating: number;
  content: string;
  status?: string;
  createdAt: string;
};

export default function FacultyFeedbackHistoryClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<FeedbackRow[]>([]);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "with_rating" | "positive" | "needs_work">("all");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/feedback", { cache: "no-store" });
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
  }, []);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const text = `${r.projectTitle} ${r.studentName || ""} ${r.department || ""} ${r.content}`.toLowerCase();
      if (q.trim() && !text.includes(q.trim().toLowerCase())) return false;
      if (filter === "with_rating") return (r.rating || 0) >= 1;
      if (filter === "positive") return (r.rating || 0) >= 4;
      if (filter === "needs_work") return (r.rating || 0) <= 2;
      return true;
    });
  }, [rows, q, filter]);

  const avgRating = useMemo(() => {
    const rated = rows.filter((r) => (r.rating || 0) > 0);
    if (rated.length === 0) return 0;
    return Number((rated.reduce((acc, r) => acc + (r.rating || 0), 0) / rated.length).toFixed(1));
  }, [rows]);

  return (
    <div className="space-y-5">
      <div>
        <div className="text-2xl font-semibold tracking-tight text-slate-900">Feedback History</div>
        <div className="mt-1 text-sm text-slate-600">Track all feedback you’ve given to students</div>
      </div>

      <Card className="border-slate-200 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All" },
              { id: "with_rating", label: "With Rating" },
              { id: "positive", label: "Positive" },
              { id: "needs_work", label: "Needs Work" },
            ].map((p) => (
              <Button
                key={p.id}
                variant={filter === (p.id as any) ? "default" : "outline"}
                onClick={() => setFilter(p.id as any)}
                className={filter === (p.id as any) ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search feedback…" className="pl-10" />
            </div>
            <Badge variant="outline" className="border-slate-200 text-slate-600">
              Total: {rows.length} · Avg Rating: {avgRating}⭐
            </Badge>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {loading ? (
          <>
            <Card className="border-slate-200 p-5"><Skeleton className="h-24 w-full" /></Card>
            <Card className="border-slate-200 p-5"><Skeleton className="h-24 w-full" /></Card>
          </>
        ) : filtered.length === 0 ? (
          <Card className="border-slate-200 p-10 text-center text-sm text-slate-600">
            No feedback given yet.
          </Card>
        ) : (
          filtered.map((r) => (
            <Card key={r.id} className="border-slate-200 p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="truncate text-lg font-semibold text-slate-900">{r.projectTitle}</div>
                  <div className="mt-1 text-sm text-slate-600">
                    {r.studentName ? `by ${r.studentName}` : "Student"}{r.department ? ` · ${r.department}` : ""}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="bg-amber-50 text-amber-700 border border-amber-200">
                    {"⭐".repeat(Math.max(0, Math.min(5, r.rating || 0)))}{" "}
                    <span className="ml-1 text-xs">{r.rating || 0}</span>
                  </Badge>
                  {r.status ? (
                    <Badge variant="outline" className="border-slate-200 text-slate-600">
                      {r.status}
                    </Badge>
                  ) : null}
                </div>
              </div>

              <div className="mt-3 line-clamp-3 text-sm text-slate-700">{r.content}</div>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-xs text-slate-500">{new Date(r.createdAt).toLocaleString()}</div>
                <Button variant="link" className="px-0 text-blue-600" onClick={() => router.push(`/projects/${encodeURIComponent(r.projectId)}`)}>
                  View Project →
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

