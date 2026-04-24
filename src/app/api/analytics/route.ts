import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const { userId, role } = await getSession();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const targetUserId = searchParams.get("userId") || userId;

    // Must be admin or the user themselves to view stats
    if (targetUserId !== userId && role !== "ADMIN" && role !== "FACULTY") {
       return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const totalProjects = await db.project.count({ where: { userId: targetUserId } });
    const submitted = await db.project.count({ where: { userId: targetUserId, status: "SUBMITTED" } });
    const inReview = await db.project.count({ where: { userId: targetUserId, status: "IN_REVIEW" } });
    const approved = await db.project.count({ where: { userId: targetUserId, status: "APPROVED" } });
    
    // Total aggregate likes
    const likesAggr = await db.projectCounts.aggregate({
      where: { project: { userId: targetUserId } },
      _sum: { likeCount: true }
    });

    // Profile Completion (calculate based on filled fields in User)
    const user = await db.user.findUnique({ where: { id: targetUserId } });
    let profileCompletion = 0;
    if (user) {
      const fields = [user.name, user.email, user.department, user.college, user.year, user.avatar, user.bio];
      const filled = fields.filter(f => f && f.length > 0).length;
      profileCompletion = Math.round((filled / fields.length) * 100);
    }

    return NextResponse.json({
      success: true,
      stats: {
        totalProjects,
        submitted,
        inReview,
        approved,
        totalLikes: likesAggr._sum.likeCount || 0,
        profileCompletion
      }
    });

  } catch (err) {
    console.error("Analytics Error:", err);
    return NextResponse.json({ error: "Failed to load analytics" }, { status: 500 });
  }
}
