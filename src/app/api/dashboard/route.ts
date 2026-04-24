import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const { userId } = await getSession();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { id: userId },
      include: {
        projects: {
          orderBy: { createdAt: "desc" },
          take: 5
        },
        notifications: {
          orderBy: { createdAt: "desc" },
          take: 5
        }
      }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Since we took 5 projects for recent projects list, we need raw aggregates for all projects
    const totalProjects = await db.project.count({ where: { userId } });
    const submitted = await db.project.count({ where: { userId, status: "SUBMITTED" } });
    const draft = await db.project.count({ where: { userId, status: "DRAFT" } });
    const approved = await db.project.count({ where: { userId, status: "APPROVED" } });
    const rejected = await db.project.count({ where: { userId, status: "REJECTED" } });
    const inReview = await db.project.count({ where: { userId, status: "IN_REVIEW" } });
    const resubmitted = await db.project.count({ where: { userId, status: "RESUBMITTED" } });
    
    const pendingReview = submitted + inReview + resubmitted;

    const likesAggr = await db.projectCounts.aggregate({
      where: { project: { userId } },
      _sum: { likeCount: true }
    });
    const totalLikes = likesAggr._sum.likeCount || 0;

    // Profile Completion
    const fields = [user.name, user.email, user.department, user.college, user.year, user.avatar, user.bio];
    const filled = fields.filter(f => f && f.length > 0).length;
    const profileCompletion = Math.round((filled / fields.length) * 100);

    return NextResponse.json({
      totalProjects,
      submitted,
      draft,
      pendingReview,
      approved,
      rejected,
      totalLikes,
      profileCompletion,
      recentProjects: user.projects,
      notifications: user.notifications,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
