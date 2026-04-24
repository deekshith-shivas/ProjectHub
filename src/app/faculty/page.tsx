import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyOverviewClient from "./overview/client-page";
import { db } from "@/lib/db";

export default async function FacultyDashboard() {
  const { userId, role } = await getSession();

  if (!userId || !isFaculty(role)) {
    redirect("/login");
  }

  const faculty = await db.faculty.findUnique({ where: { id: userId } });
  if (!faculty) redirect("/login");

  const projects = await db.project.findMany({
    where: role === "admin" ? {} : { facultyId: userId },
    include: {
      student: { select: { id: true, name: true, usn: true, department: true, year: true } },
      submissions: { orderBy: { createdAt: "desc" }, take: 1 },
      _count: { select: { comments: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  const totalStudents = new Set(projects.map((p) => p.studentId)).size;
  const pendingReviews = projects.filter((p) =>
    ["Submitted", "submitted", "Assigned to Faculty", "assigned", "pending", "Pending", "IN_REVIEW", "In Review"].includes(p.status)
  ).length;
  const completedReviews = projects.filter((p) =>
    ["Approved", "approved", "Rejected", "rejected", "Changes", "changes", "Resubmitted", "RESUBMITTED"].includes(p.status)
  ).length;

  const avgRatingAgg = await db.comment.aggregate({
    _avg: { rating: true },
    where: { isFaculty: true, authorName: faculty.name, rating: { not: null } },
  });
  const avgRating = avgRatingAgg._avg.rating ? Number(avgRatingAgg._avg.rating.toFixed(1)) : 0;

  // Rough avg review time (days from latest submission to now for pending)
  const now = Date.now();
  const pendingWithDates = projects
    .map((p) => ({
      createdAt: (p.submissions?.[0]?.submittedAt || p.submissions?.[0]?.createdAt || p.createdAt) as Date,
      status: p.status,
    }))
    .filter((p) =>
      ["Submitted", "submitted", "Assigned to Faculty", "assigned", "pending", "Pending", "IN_REVIEW", "In Review"].includes(p.status)
    );
  const avgReviewTimeDays =
    pendingWithDates.length === 0
      ? 0
      : Number(
          (
            pendingWithDates.reduce((acc, p) => acc + (now - new Date(p.createdAt).getTime()), 0) /
            pendingWithDates.length /
            (1000 * 60 * 60 * 24)
          ).toFixed(1)
        );

  const studentCompletionRate =
    totalStudents === 0
      ? 0
      : Math.round(
          (new Set(projects.filter((p) => ["Approved", "approved"].includes(p.status)).map((p) => p.studentId)).size /
            totalStudents) *
            100
        );

  const urgentReviews = projects
    .filter((p) =>
      ["Submitted", "submitted", "Assigned to Faculty", "assigned", "pending", "Pending", "IN_REVIEW", "In Review"].includes(p.status)
    )
    .map((p) => {
      const submittedAt = (p.submissions?.[0]?.submittedAt || p.submissions?.[0]?.createdAt || p.createdAt) as Date;
      const daysWaiting = Math.max(0, Math.floor((now - new Date(submittedAt).getTime()) / (1000 * 60 * 60 * 24)));
      return { project: p, daysWaiting };
    })
    .sort((a, b) => b.daysWaiting - a.daysWaiting)
    .slice(0, 3);

  const notifications = await db.notification.findMany({
    where: { facultyId: userId },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <FacultyOverviewClient
      facultyName={faculty.name}
      pendingReviews={pendingReviews}
      completedReviews={completedReviews}
      totalStudents={totalStudents}
      avgReviewTimeDays={avgReviewTimeDays}
      avgRating={avgRating}
      studentCompletionRate={studentCompletionRate}
      urgentReviews={urgentReviews.map((u) => ({
        id: u.project.id,
        title: u.project.title,
        studentName: u.project.student?.name || "Student",
        department: u.project.student?.department || "",
        daysWaiting: u.daysWaiting,
      }))}
      recentActivity={notifications.map((n) => ({
        id: n.id,
        title: n.title,
        createdAt: n.createdAt.toISOString(),
      }))}
    />
  );
}
