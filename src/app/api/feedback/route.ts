import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isFaculty } from "@/lib/auth";

export async function GET() {
  try {
    const { userId, role } = await getSession();
    const asFaculty = isFaculty(role);

    if (asFaculty && userId) {
      const faculty = await db.faculty.findUnique({ where: { id: userId } });
      if (!faculty) {
        return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
      }

      // Feedback history authored by this faculty (stored as Comment.isFaculty=true)
      const facultyComments = await db.comment.findMany({
        where: {
          isFaculty: true,
          authorName: faculty.name,
          parentId: null,
        },
        orderBy: { createdAt: "desc" },
        include: {
          project: {
            select: {
              id: true,
              title: true,
              status: true,
              student: { select: { name: true, department: true, usn: true } },
            },
          },
        },
      });

      return NextResponse.json(
        facultyComments.map((c) => ({
          id: c.id,
          projectId: c.projectId,
          projectTitle: c.project.title,
          studentName: c.project.student?.name,
          department: c.project.student?.department,
          rating: c.rating || 0,
          content: c.content,
          status: c.project.status,
          createdAt: c.createdAt,
        }))
      );
    }

    // Student view (default): faculty feedback on the student's projects
    const currentStudent = userId
      ? await db.student.findUnique({ where: { id: userId } })
      : await db.student.findFirst();

    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const facultyComments = await db.comment.findMany({
      where: {
        isFaculty: true,
        project: { studentId: currentStudent.id },
        parentId: null,
      },
      orderBy: { createdAt: "desc" },
      include: {
        project: { select: { id: true, title: true } },
        replies: { orderBy: { createdAt: "asc" } },
      },
    });

    return NextResponse.json(
      facultyComments.map((comment) => ({
        id: comment.id,
        projectId: comment.projectId,
        projectTitle: comment.project.title,
        facultyName: comment.authorName,
        content: comment.content,
        rating: comment.rating,
        replied: comment.replies.length > 0,
        replies: comment.replies,
        createdAt: comment.createdAt,
      }))
    );
  } catch (error) {
    console.error("Feedback GET error:", error);
    return NextResponse.json({ error: "Failed to fetch feedback" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { userId, role } = await getSession();
    if (!userId || !isFaculty(role)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const faculty = await db.faculty.findUnique({ where: { id: userId } });
    if (!faculty) {
      return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
    }

    const body = await req.json();
    const { projectId, content, rating } = body as {
      projectId?: string;
      content?: string;
      rating?: number;
    };

    if (!projectId || !content || typeof content !== "string" || content.trim().length === 0) {
      return NextResponse.json({ error: "projectId and content are required" }, { status: 400 });
    }

    const project = await db.project.findUnique({ where: { id: projectId } });
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Persist feedback as a Comment tied to the project + student, marked as faculty-authored.
    const comment = await db.comment.create({
      data: {
        projectId,
        studentId: project.studentId,
        authorName: faculty.name,
        content: content.trim(),
        rating: typeof rating === "number" ? Math.max(0, Math.min(5, Math.round(rating))) : null,
        isFaculty: true,
      },
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error("Feedback POST error:", error);
    return NextResponse.json({ error: "Failed to submit feedback" }, { status: 500 });
  }
}
