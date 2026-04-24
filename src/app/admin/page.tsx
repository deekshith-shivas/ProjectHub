import { db } from "@/lib/db";
import AdminDashboardClient from "./client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const { userId, role } = await getSession();
  
  if (!userId || role !== "admin") {
    redirect("/login");
  }

  const [students, projects, announcements, submissions, notifications, adminProfile, allFaculty, logs, broadcasts] = await Promise.all([
    db.student.findMany({ include: { projects: true } }),
    db.project.findMany({
      include: { student: true, faculty: true, submissions: { orderBy: { createdAt: "desc" }, take: 1 } },
      orderBy: { createdAt: "desc" }
    }),
    db.announcement.findMany({ orderBy: { createdAt: "desc" }, take: 15 }),
    db.submission.findMany({
      orderBy: { createdAt: "desc" }, take: 30,
      include: { project: { include: { student: true, faculty: true } } }
    }),
    db.notification.findMany({
      orderBy: { createdAt: "desc" }, take: 20,
      include: { student: true, faculty: true }
    }),
    db.faculty.findUnique({ where: { id: userId } }),
    db.faculty.findMany({ orderBy: { name: "asc" } }),
    (db as any).systemLog?.findMany({ orderBy: { createdAt: "desc" }, take: 50 }) || [],
    (db as any).broadcastHistory?.findMany({ orderBy: { createdAt: "desc" }, take: 20 }) || [],
  ]);

  const totalProjects = projects.length;
  const pendingApprovals = projects.filter(p => !p.facultyId && ["Pending", "Submitted", "pending", "submitted"].includes(p.status)).length;
  const approvedProjects = projects.filter(p => p.status === "Approved" || p.status === "approved").length;
  const rejectedProjects = projects.filter(p => p.status === "Rejected" || p.status === "rejected").length;
  const assignedProjects = projects.filter(p => p.facultyId).length;

  return (
    <AdminDashboardClient
      initialData={{ 
        students, projects, announcements, submissions, notifications, logs, broadcasts,
        admin: adminProfile,
        faculty: allFaculty,
        stats: { totalProjects, pendingApprovals, approvedProjects, rejectedProjects, assignedProjects } 
      }}
    />
  );
}
