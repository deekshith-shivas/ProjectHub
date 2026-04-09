import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const projects = await db.project.findMany({
      where: { studentId: currentStudent.id },
      select: { status: true, techStack: true, views: true, title: true, createdAt: true },
    });

    const totalProjects = projects.length;
    const approved = projects.filter((p) => p.status === "approved").length;
    const approvedRate = totalProjects > 0 ? Math.round((approved / totalProjects) * 100) : 0;
    const totalViews = projects.reduce((sum, p) => sum + p.views, 0);

    // Total likes received on this student's projects
    const totalLikes = await db.like.count({
      where: { project: { studentId: currentStudent.id } },
    });

    // Status distribution
    const statusDistribution: Record<string, number> = {};
    for (const p of projects) {
      statusDistribution[p.status] = (statusDistribution[p.status] || 0) + 1;
    }

    // Tech stack popularity
    const techCount: Record<string, number> = {};
    for (const p of projects) {
      try {
        const techs: string[] = JSON.parse(p.techStack);
        for (const tech of techs) {
          const t = tech.trim().toLowerCase();
          if (t) {
            techCount[t] = (techCount[t] || 0) + 1;
          }
        }
      } catch {
        // skip invalid JSON
      }
    }
    const techStackPopularity = Object.entries(techCount)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    // Monthly activity (last 6 months)
    const now = new Date();
    const monthlyActivity: { month: string; count: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const nextMonth = new Date(d.getFullYear(), d.getMonth() + 1, 1);
      const monthLabel = d.toLocaleString("default", {
        month: "short",
        year: "numeric",
      });
      const count = projects.filter(
        (p) => p.createdAt >= d && p.createdAt < nextMonth
      ).length;
      monthlyActivity.push({ month: monthLabel, count });
    }

    // Top viewed projects
    const topViewedProjects = [...projects]
      .sort((a, b) => b.views - a.views)
      .slice(0, 5)
      .map((p) => ({ title: p.title, views: p.views }));

    return NextResponse.json({
      totalProjects,
      approvedRate,
      totalViews,
      totalLikes,
      statusDistribution,
      techStackPopularity,
      monthlyActivity,
      topViewedProjects,
    });
  } catch (error) {
    console.error("Analytics GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
