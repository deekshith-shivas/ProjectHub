"use client";

import { useRouter } from "next/navigation";
import { BarChart3, GraduationCap, MessageSquare, Timer, Star, FileText, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type UrgentReview = {
  id: string;
  title: string;
  studentName: string;
  department: string;
  daysWaiting: number;
};

type RecentActivity = {
  id: string;
  title: string;
  createdAt: string;
};

export default function FacultyOverviewClient(props: {
  facultyName: string;
  pendingReviews: number;
  completedReviews: number;
  totalStudents: number;
  avgReviewTimeDays: number;
  avgRating: number;
  studentCompletionRate: number;
  urgentReviews: UrgentReview[];
  recentActivity: RecentActivity[];
}) {
  const router = useRouter();

  const statCards = [
    {
      label: "Pending Reviews",
      value: props.pendingReviews,
      icon: FileText,
      color: "text-red-600",
      bg: "bg-red-50",
      href: "/faculty/review-queue",
    },
    {
      label: "Completed Reviews",
      value: props.completedReviews,
      icon: CheckCircle2,
      color: "text-green-700",
      bg: "bg-green-50",
      href: "/faculty/feedback-history",
    },
    {
      label: "Assigned Students",
      value: props.totalStudents,
      icon: GraduationCap,
      color: "text-blue-700",
      bg: "bg-blue-50",
      href: "/faculty/students",
    },
    {
      label: "Avg Review Time",
      value: `${props.avgReviewTimeDays}d`,
      icon: Timer,
      color: "text-amber-700",
      bg: "bg-amber-50",
      href: "/faculty/analytics",
    },
    {
      label: "Avg Rating Given",
      value: props.avgRating.toFixed(1),
      icon: Star,
      color: "text-violet-700",
      bg: "bg-violet-50",
      href: "/faculty/feedback-history",
    },
    {
      label: "Completion Rate",
      value: `${props.studentCompletionRate}%`,
      icon: BarChart3,
      color: "text-cyan-700",
      bg: "bg-cyan-50",
      href: "/faculty/analytics",
    },
  ] as const;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="text-sm font-medium text-slate-500">Welcome back,</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
          {props.facultyName}
        </div>
        <div className="mt-2 text-slate-600">
          You have <span className="font-semibold text-slate-900">{props.pendingReviews}</span> projects pending review.
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {statCards.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => router.push(s.href)}
            className="text-left"
          >
            <Card className="h-full border-slate-200 p-4 transition hover:-translate-y-0.5 hover:shadow-sm">
              <div className={cn("flex size-9 items-center justify-center rounded-xl", s.bg)}>
                <s.icon className={cn("size-4", s.color)} />
              </div>
              <div className="mt-3 text-xl font-semibold text-slate-900">{s.value}</div>
              <div className="mt-0.5 text-xs font-medium text-slate-500">{s.label}</div>
            </Card>
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-slate-200 p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">Urgent Reviews</div>
              <div className="text-xs text-slate-500">{props.urgentReviews.length} items</div>
            </div>
            <Button variant="outline" onClick={() => router.push("/faculty/review-queue")}>
              Open queue <ArrowRight />
            </Button>
          </div>

          <div className="mt-4 space-y-3">
            {props.urgentReviews.map((r) => {
              const priority =
                r.daysWaiting > 7 ? { dot: "bg-red-600", label: "Overdue" } :
                r.daysWaiting > 3 ? { dot: "bg-amber-500", label: "Pending" } :
                { dot: "bg-blue-600", label: "Recent" };

              return (
                <div
                  key={r.id}
                  className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={cn("size-2 rounded-full", priority.dot)} />
                      <span className="text-xs font-semibold text-slate-600">{priority.label}</span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs text-slate-500">{r.daysWaiting}d waiting</span>
                    </div>
                    <div className="mt-1 truncate text-sm font-semibold text-slate-900">{r.title}</div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {r.studentName} · {r.department}
                    </div>
                  </div>
                  <Button
                    variant="link"
                    className="h-auto justify-start px-0 text-blue-600"
                    onClick={() => router.push(`/faculty/review-queue?highlight=${encodeURIComponent(r.id)}`)}
                  >
                    Review Now <ArrowRight className="size-4" />
                  </Button>
                </div>
              );
            })}

            {props.urgentReviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
                All caught up — no urgent reviews.
              </div>
            ) : null}
          </div>
        </Card>

        <Card className="border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">Recent Activity</div>
              <div className="text-xs text-slate-500">{props.recentActivity.length} items</div>
            </div>
            <Button variant="outline" size="icon" onClick={() => router.push("/faculty/notifications")} aria-label="Open notifications">
              <MessageSquare className="size-4" />
            </Button>
          </div>

          <div className="mt-4 space-y-3">
            {props.recentActivity.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => router.push("/faculty/notifications")}
                className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:shadow-sm"
              >
                <div className="text-sm font-medium text-slate-900">{a.title}</div>
                <div className="mt-1 text-xs text-slate-500">{new Date(a.createdAt).toLocaleString()}</div>
              </button>
            ))}

            {props.recentActivity.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
                No activity yet.
              </div>
            ) : null}
          </div>
        </Card>
      </div>

      <Card className="border-slate-200 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-900">Quick Actions</div>
            <div className="text-xs text-slate-500">Jump straight into your main workflows.</div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button onClick={() => router.push("/faculty/review-queue")}>
              Start Review <ArrowRight />
            </Button>
            <Button variant="outline" onClick={() => router.push("/faculty/students")}>
              View Students
            </Button>
            <Button variant="outline" onClick={() => router.push("/faculty/analytics")}>
              Reports
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

