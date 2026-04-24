import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { userId } = await getSession();

    const project = await db.project.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            studentId: true,
            avatar: true,
            department: true,
          },
        },
        likes: userId ? { where: { userId } } : false,
        bookmarks: userId ? { where: { userId } } : false,
        counts: true,
        comments: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true, studentId: true },
            },
            replies: {
              include: {
                user: {
                  select: { id: true, name: true, avatar: true, studentId: true },
                },
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({
      ...project,
      student: project.user, // for backward compatibility in UI
      isLiked: !!project.likes?.length,
      isBookmarked: !!project.bookmarks?.length,
      likeCount: project.counts?.likeCount || 0,
      bookmarkCount: project.counts?.bookmarkCount || 0,
      commentCount: project.counts?.commentCount || 0,
    });
  } catch (error) {
    console.error("Project GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { userId, role } = await getSession();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, techStack, liveUrl, githubUrl, tags, status } = body;

    const existing = await db.project.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Role check
    if (existing.userId !== userId && role !== "FACULTY" && role !== "ADMIN") {
       return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const updatedStatus = status ? status.toUpperCase() : existing.status;

    const project = await db.project.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(description !== undefined && { description }),
        ...(techStack !== undefined && { techStack }),
        ...(liveUrl !== undefined && { liveUrl }),
        ...(githubUrl !== undefined && { githubUrl }),
        ...(tags !== undefined && { tags }),
        status: updatedStatus,
      },
    });

    if (updatedStatus === "SUBMITTED" && existing.status !== "SUBMITTED") {
      await db.notification.create({
        data: {
          userId: existing.userId,
          title: "Project Submitted",
          message: `Project "${project.title}" has been placed in the evaluation queue.`,
          type: "INFO",
        }
      });
      await db.activityLog.create({
         data: { userId: existing.userId, action: "PROJECT_SUBMIT", projectId: id, severity: "INFO" }
      });
    }

    return NextResponse.json(project);
  } catch (error) {
    console.error("Project PUT error:", error);
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { userId, role } = await getSession();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const existing = await db.project.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Check auth
    if (existing.userId !== userId && role !== "ADMIN") {
       return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    // Manual cascading just in case schema doesn't completely support it on SQLite
    await db.like.deleteMany({ where: { projectId: id } });
    await db.bookmark.deleteMany({ where: { projectId: id } });
    await db.comment.deleteMany({ where: { projectId: id } });
    await db.activityLog.deleteMany({ where: { projectId: id } });
    await db.projectCounts.deleteMany({ where: { projectId: id } });
    await db.peerReview.deleteMany({ where: { projectId: id } });
    
    await db.project.delete({ where: { id } });

    await db.userCounts.update({
       where: { userId: existing.userId },
       data: { projectCount: { decrement: 1 } }
    });

    return NextResponse.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error("Project DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
