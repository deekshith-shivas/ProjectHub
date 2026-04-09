import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const currentStudent = await db.student.findFirst();

    const project = await db.project.findUnique({
      where: { id },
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
        likes: currentStudent
          ? { where: { studentId: currentStudent.id } }
          : false,
        bookmarks: currentStudent
          ? { where: { studentId: currentStudent.id } }
          : false,
        _count: {
          select: {
            likes: true,
            bookmarks: true,
            comments: true,
          },
        },
        comments: {
          include: {
            student: {
              select: { id: true, name: true, avatar: true, usn: true },
            },
            replies: {
              include: {
                student: {
                  select: { id: true, name: true, avatar: true, usn: true },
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
      id: project.id,
      title: project.title,
      description: project.description,
      techStack: project.techStack,
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      tags: project.tags,
      status: project.status,
      views: project.views,
      student: project.student,
      isLiked: project.likes?.length > 0 ?? false,
      isBookmarked: project.bookmarks?.length > 0 ?? false,
      likeCount: project._count.likes,
      bookmarkCount: project._count.bookmarks,
      commentCount: project._count.comments,
      comments: project.comments,
      createdAt: project.createdAt,
      updatedAt: project.updatedAt,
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
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const body = await request.json();
    const { title, description, techStack, liveUrl, githubUrl, tags, status } = body;

    const existing = await db.project.findUnique({ where: { id } });
    if (!existing || existing.studentId !== currentStudent.id) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const project = await db.project.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(description !== undefined && { description }),
        ...(techStack !== undefined && { techStack }),
        ...(liveUrl !== undefined && { liveUrl }),
        ...(githubUrl !== undefined && { githubUrl }),
        ...(tags !== undefined && { tags }),
        ...(status !== undefined && { status }),
      },
    });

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
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const existing = await db.project.findUnique({ where: { id } });
    if (!existing || existing.studentId !== currentStudent.id) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    await db.like.deleteMany({ where: { projectId: id } });
    await db.bookmark.deleteMany({ where: { projectId: id } });
    await db.comment.deleteMany({ where: { projectId: id } });
    await db.submission.deleteMany({ where: { projectId: id } });
    await db.project.delete({ where: { id } });

    return NextResponse.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error("Project DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
