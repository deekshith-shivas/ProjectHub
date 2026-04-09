import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get("projectId");

    if (!projectId) {
      return NextResponse.json(
        { error: "projectId is required" },
        { status: 400 }
      );
    }

    const comments = await db.comment.findMany({
      where: {
        projectId,
        parentId: null,
      },
      orderBy: { createdAt: "desc" },
      include: {
        student: {
          select: { id: true, name: true, avatar: true, usn: true },
        },
        replies: {
          orderBy: { createdAt: "asc" },
          include: {
            student: {
              select: { id: true, name: true, avatar: true, usn: true },
            },
          },
        },
      },
    });

    return NextResponse.json(comments);
  } catch (error) {
    console.error("Comments GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch comments" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const body = await request.json();
    const { projectId, content, parentId } = body;

    if (!projectId || !content || typeof content !== "string" || content.trim().length === 0) {
      return NextResponse.json(
        { error: "projectId and content are required" },
        { status: 400 }
      );
    }

    // Verify project exists
    const project = await db.project.findUnique({ where: { id: projectId } });
    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    const comment = await db.comment.create({
      data: {
        projectId,
        studentId: currentStudent.id,
        authorName: currentStudent.name,
        content: content.trim(),
        parentId: parentId || null,
      },
      include: {
        student: {
          select: { id: true, name: true, avatar: true, usn: true },
        },
      },
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error("Comments POST error:", error);
    return NextResponse.json(
      { error: "Failed to create comment" },
      { status: 500 }
    );
  }
}
