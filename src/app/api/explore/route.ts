import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const department = searchParams.get("department") || "";
    const tech = searchParams.get("tech") || "";
    const status = searchParams.get("status") || "";
    const sort = searchParams.get("sort") || "latest";

    const where: Record<string, unknown> = {
      studentId: { not: currentStudent.id },
    };

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }

    if (department) {
      where.student = { department };
    }

    if (status) {
      where.status = status;
    }

    if (tech) {
      where.techStack = { contains: tech };
    }

    let orderBy: Record<string, string> = { createdAt: "desc" };
    if (sort === "most_viewed") orderBy = { views: "desc" };
    if (sort === "most_liked") orderBy = { likes: { _count: "desc" } };

    const projects = await db.project.findMany({
      where,
      orderBy,
      include: {
        student: {
          select: {
            id: true,
            name: true,
            usn: true,
            avatar: true,
            department: true,
          },
        },
        _count: {
          select: {
            likes: true,
            bookmarks: true,
            comments: true,
          },
        },
      },
    });

    // Get current student's likes and bookmarks for isLiked/isBookmarked
    const studentLikes = await db.like.findMany({
      where: { studentId: currentStudent.id },
      select: { projectId: true },
    });
    const studentBookmarks = await db.bookmark.findMany({
      where: { studentId: currentStudent.id },
      select: { projectId: true },
    });

    const likedProjectIds = new Set(studentLikes.map((l) => l.projectId));
    const bookmarkedProjectIds = new Set(studentBookmarks.map((b) => b.projectId));

    return NextResponse.json(
      projects.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        techStack: p.techStack,
        liveUrl: p.liveUrl,
        githubUrl: p.githubUrl,
        tags: p.tags,
        status: p.status,
        views: p.views,
        student: p.student,
        likeCount: p._count.likes,
        bookmarkCount: p._count.bookmarks,
        commentCount: p._count.comments,
        isLiked: likedProjectIds.has(p.id),
        isBookmarked: bookmarkedProjectIds.has(p.id),
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      }))
    );
  } catch (error) {
    console.error("Explore GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch explore projects" },
      { status: 500 }
    );
  }
}
