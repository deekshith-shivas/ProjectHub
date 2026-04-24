"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle, ExternalLink, Github, MessageSquare, Search, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type ReviewProject = {
  id: string;
  title: string;
  description: string;
  techStack: string;
  liveUrl?: string;
  githubUrl?: string;
  status: string;
  views: number;
  commentCount: number;
  createdAt: string;
  student: { name: string; usn: string; department: string; year?: string };
  submission?: { status: string; createdAt: string; submittedAt?: string | null } | null;
};

const templates = [
  { label: "Excellent Work", text: "Outstanding project! Well-researched and implemented." },
  { label: "Needs Improvement", text: "Good effort but some areas need more work." },
  { label: "Good but incomplete", text: "Decent start but project feels incomplete." },
  { label: "Requires Resubmit", text: "Please address the following issues and resubmit." },
] as const;

function daysSince(iso: string) {
  const ms = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24)));
}

function priorityFor(daysWaiting: number) {
  if (daysWaiting > 7) return { stripe: "bg-red-600", dot: "bg-red-600", label: "Overdue" };
  if (daysWaiting > 3) return { stripe: "bg-amber-500", dot: "bg-amber-500", label: "Pending" };
  return { stripe: "bg-blue-600", dot: "bg-blue-600", label: "Recent" };
}

export default function FacultyReviewQueueClient({ facultyId }: { facultyId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const highlight = searchParams.get("highlight");

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<ReviewProject[]>([]);

  const [filter, setFilter] = useState<"all" | "submitted" | "resubmitted">("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<ReviewProject | null>(null);
  const [rating, setRating] = useState<number>(5);
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/explore?userId=${encodeURIComponent(facultyId)}&sort=latest`, { cache: "no-store" });
        const json = await res.json();
        if (!mounted) return;
        setItems(json || []);
      } catch {
        if (!mounted) return;
        setItems([]);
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
    const base = items.filter((p) => {
      const text = `${p.title} ${p.description} ${p.student?.name} ${p.student?.department} ${p.student?.usn}`.toLowerCase();
      if (q.trim() && !text.includes(q.trim().toLowerCase())) return false;
      if (filter === "submitted") return (p.status || "").toLowerCase().includes("submitted");
      if (filter === "resubmitted") return (p.status || "").toLowerCase().includes("resubmitted") || (p.status || "").toLowerCase().includes("changes");
      return true;
    });
    const sorted = [...base].sort((a, b) => {
      const ad = new Date(a.createdAt).getTime();
      const bd = new Date(b.createdAt).getTime();
      return sort === "newest" ? bd - ad : ad - bd;
    });
    return sorted;
  }, [items, q, filter, sort]);

  const openDialog = async (p: ReviewProject, mode: "approve" | "reject" | "feedback") => {
    setActive(p);
    setOpen(true);
    setRating(5);
    setFeedback("");

    // Increment views when opening a project to review
    try {
      await fetch(`/api/projects/${encodeURIComponent(p.id)}/view`, { method: "POST" });
    } catch { }

    if (mode === "approve") {
      setFeedback("Outstanding project! Well-researched and implemented.");
    } else if (mode === "reject") {
      setFeedback("Good effort, but this submission does not meet the required criteria yet.");
    }
  };

  const submit = async (action: "APPROVED" | "REJECTED" | "RESUBMITTED") => {
    if (!active) return;
    setSaving(true);
    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: active.id, content: feedback, rating }),
      });

      // Map premium dashboard statuses to existing backend statuses where possible
      const statusMap: Record<string, string> = {
        APPROVED: "Approved",
        REJECTED: "Rejected",
        RESUBMITTED: "Changes",
      };

      await fetch("/api/evaluations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: active.id, status: statusMap[action], feedback }),
      });

      setItems((prev) => prev.filter((p) => p.id !== active.id));
      setOpen(false);
      setActive(null);
      toast.success("Project reviewed successfully!");
      router.refresh();
    } catch {
      toast.error("Failed to submit review.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-semibold tracking-tight text-slate-900">Review Queue</div>
          <div className="mt-1 text-sm text-slate-600">
            Projects submitted by students awaiting review
          </div>
        </div>
        <Badge className="w-fit bg-red-50 text-red-700 hover:bg-red-50 border border-red-200">
          {filtered.length} items
        </Badge>
      </div>

      <Card className="border-slate-200 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All" },
              { id: "submitted", label: "Submitted" },
              { id: "resubmitted", label: "Resubmitted" },
            ].map((p) => (
              <Button
                key={p.id}
                variant={filter === (p.id as any) ? "default" : "outline"}
                onClick={() => setFilter(p.id as any)}
                className={cn(filter === (p.id as any) ? "bg-blue-600 hover:bg-blue-700" : "")}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, student…" className="pl-10" />
            </div>
            <select
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm"
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {loading ? (
          <>
            <Card className="border-slate-200 p-5"><Skeleton className="h-24 w-full" /></Card>
            <Card className="border-slate-200 p-5"><Skeleton className="h-24 w-full" /></Card>
            <Card className="border-slate-200 p-5"><Skeleton className="h-24 w-full" /></Card>
          </>
        ) : filtered.length === 0 ? (
          <Card className="border-slate-200 p-10 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
              <CheckCircle className="size-6" />
            </div>
            <div className="mt-4 text-lg font-semibold text-slate-900">All caught up!</div>
            <div className="mt-1 text-sm text-slate-600">No projects pending review.</div>
          </Card>
        ) : (
          filtered.map((p) => {
            const submittedIso = p.submission?.submittedAt || p.submission?.createdAt || p.createdAt;
            const waiting = daysSince(submittedIso);
            const priority = priorityFor(waiting);
            const isHighlighted = highlight === p.id;

            const techs = (() => {
              try {
                return (JSON.parse(p.techStack || "[]") as string[]).slice(0, 6);
              } catch {
                return [];
              }
            })();

            return (
              <Card
                key={p.id}
                className={cn(
                  "border-slate-200 overflow-hidden",
                  isHighlighted && "ring-4 ring-blue-600/10 border-blue-200"
                )}
              >
                <div className="flex">
                  <div className={cn("w-1.5", priority.stripe)} />
                  <div className="flex-1 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={cn("size-2 rounded-full", priority.dot)} />
                          <span className="text-xs font-semibold text-slate-600">{priority.label}</span>
                          <span className="text-xs text-slate-400">·</span>
                          <span className="text-xs text-slate-500">Submitted {waiting} days ago</span>
                        </div>
                        <div className="mt-2 text-xl font-semibold text-slate-900">{p.title}</div>
                        <div className="mt-1 text-sm text-slate-600">
                          {p.student.name} · {p.student.department}
                          {p.student.year ? ` · ${p.student.year}` : ""}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">USN: {p.student.usn}</div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="border-slate-200 text-slate-600">
                          {(p.status || "SUBMITTED").toUpperCase()}
                        </Badge>
                      </div>
                    </div>

                    <div className="mt-4 line-clamp-3 text-sm text-slate-700">{p.description}</div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {techs.map((t) => (
                        <Badge key={t} variant="secondary" className="bg-slate-100 text-slate-700">
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                      {p.githubUrl ? (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-600"
                          rel="noreferrer"
                        >
                          <Github className="size-4" /> GitHub
                        </a>
                      ) : null}
                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-600"
                          rel="noreferrer"
                        >
                          <ExternalLink className="size-4" /> Live Demo
                        </a>
                      ) : null}
                      <span className="text-slate-300">|</span>
                      <span className="text-slate-600">👁 {p.views} views</span>
                      <span className="text-slate-600">💬 {p.commentCount} feedback</span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      <Button
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => openDialog(p, "approve")}
                      >
                        <CheckCircle /> Approve
                      </Button>
                      <Button variant="destructive" onClick={() => openDialog(p, "reject")}>
                        <XCircle /> Reject
                      </Button>
                      <Button variant="outline" onClick={() => openDialog(p, "feedback")}>
                        <MessageSquare /> Feedback
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between gap-3">
              <span className="truncate">Review: {active?.title || ""}</span>
              <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
                Close
              </Button>
            </DialogTitle>
          </DialogHeader>

          {active ? (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-sm font-semibold text-slate-900">
                  Student: {active.student.name} ({active.student.department}{active.student.year ? ` · ${active.student.year}` : ""})
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  Submitted: {daysSince(active.submission?.submittedAt || active.submission?.createdAt || active.createdAt)} days ago
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-slate-900">Rating</div>
                <div className="mt-2 flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const val = i + 1;
                    const filled = val <= rating;
                    return (
                      <button
                        key={val}
                        type="button"
                        className={cn(
                          "size-9 rounded-xl border transition",
                          filled
                            ? "border-amber-200 bg-amber-50 text-amber-700"
                            : "border-slate-200 bg-white text-slate-400 hover:bg-slate-50"
                        )}
                        onClick={() => setRating(val)}
                        aria-label={`Rate ${val}`}
                      >
                        ★
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold text-slate-900">Feedback</div>
                  <div className="text-xs text-slate-500">{feedback.length}/2000</div>
                </div>
                <Textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value.slice(0, 2000))}
                  placeholder="Write your detailed feedback here…"
                  className="mt-2 min-h-[140px]"
                />
              </div>

              <div>
                <div className="text-sm font-semibold text-slate-900">Quick Feedback Templates</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {templates.map((t) => (
                    <Button key={t.label} variant="outline" onClick={() => setFeedback(t.text)}>
                      {t.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <Button className="bg-green-600 hover:bg-green-700" disabled={saving} onClick={() => submit("APPROVED")}>
                  <CheckCircle /> {saving ? "Saving…" : "Approve & Save"}
                </Button>
                <Button variant="destructive" disabled={saving} onClick={() => submit("REJECTED")}>
                  <XCircle /> {saving ? "Saving…" : "Reject & Save"}
                </Button>
                <Button className="bg-amber-500 hover:bg-amber-600" disabled={saving} onClick={() => submit("RESUBMITTED")}>
                  <ArrowRight /> {saving ? "Saving…" : "Request Resubmission"}
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

