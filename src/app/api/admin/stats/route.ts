import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const { role } = await getSession();
    if (role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const q1 = db.student.findMany({ include: { projects: true } });
    const q2 = db.project.findMany({
      include: { student: true, submissions: { orderBy: { createdAt: "desc" }, take: 1 } },
      orderBy: { createdAt: "desc" }
    });
    const q3 = db.announcement.findMany({ orderBy: { createdAt: "desc" }, take: 15 });
    const q4 = db.submission.findMany({
      orderBy: { createdAt: "desc" },
      take: 30,
      include: { project: { include: { student: true } } }
    });
    const q5 = db.notification.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
      include: { student: true }
    });
    const q6 = db.faculty.findMany({ orderBy: { createdAt: "desc" } });
    const q7 = db.systemConfig.findMany();
    const q8 = db.automationRule.findMany({ orderBy: { createdAt: "desc" } });
    const q9 = db.broadcastHistory.findMany({ orderBy: { createdAt: "desc" }, take: 15 });

    const [students, projects, announcements, submissions, notifications, faculty, config, rules, broadcasts] = await Promise.all([
      q1, q2, q3, q4, q5, q6, q7, q8, q9
    ]);

    const totalProjects = projects.length;
    const pendingApprovals = (projects as any).filter((p: any) => p.status === "Pending" || p.status === "Submitted").length;
    const approvedProjects = (projects as any).filter((p: any) => p.status === "Approved").length;

    // Convert config array to map
    const configMap = (config as any).reduce((acc: any, item: any) => {
      acc[item.key] = item.value;
      return acc;
    }, {});

    return NextResponse.json({
      students,
      projects,
      announcements,
      submissions,
      notifications,
      faculty,
      automation: rules,
      broadcasts,
      config: configMap,
      stats: { totalProjects, pendingApprovals, approvedProjects }
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch admin data" }, { status: 500 });
  }
}
