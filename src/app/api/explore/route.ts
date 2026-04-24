import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { userId } = await getSession();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const department = searchParams.get("department") || "";
    const tech = searchParams.get("tech") || "";
    const sort = searchParams.get("sort") || "latest";

    const where: Record<string, unknown> = {
      // Typically Explore only shows Approved/Published projects
      status: "APPROVED"
    };

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }

    if (department) {
      where.user = { department };
    }

    if (tech) {
      where.techStack = { contains: tech };
    }

    let orderBy: any = { createdAt: "desc" };
    if (sort === "most_viewed") orderBy = { views: "desc" };
    if (sort === "most_liked") orderBy = { counts: { likeCount: "desc" } };

    const projects = await db.project.findMany({
      where,
      orderBy,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            studentId: true,
            avatar: true,
            department: true,
            year: true,
          },
        },
        counts: true
      },
    });

    let likedProjectIds = new Set<string>();
    let bookmarkedProjectIds = new Set<string>();
    
    if (userId) {
      const [userLikes, userBookmarks] = await Promise.all([
        db.like.findMany({
          where: { userId },
          select: { projectId: true },
        }),
        db.bookmark.findMany({
          where: { userId },
          select: { projectId: true },
        }),
      ]);
      likedProjectIds = new Set(userLikes.map((l) => l.projectId));
      bookmarkedProjectIds = new Set(userBookmarks.map((b) => b.projectId));
    }

    return NextResponse.json({
      success: true,
      projects: projects.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        techStack: p.techStack,
        liveUrl: p.liveUrl,
        githubUrl: p.githubUrl,
        tags: p.tags,
        status: p.status,
        views: p.views,
        student: p.user, // frontend expects object to be .student or .user
        user: p.user,
        likeCount: p.counts?.likeCount || 0,
        bookmarkCount: p.counts?.bookmarkCount || 0,
        commentCount: p.counts?.commentCount || 0,
        isLiked: likedProjectIds.has(p.id),
        isBookmarked: bookmarkedProjectIds.has(p.id),
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      }))
    });
  } catch (error) {
    console.error("Explore GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch explore projects" },
      { status: 500 }
    );
  }
}
