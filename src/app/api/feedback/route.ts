import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    // Get all faculty comments (isFaculty = true) for the current student's projects
    const facultyComments = await db.comment.findMany({
      where: {
        isFaculty: true,
        project: {
          studentId: currentStudent.id,
        },
        parentId: null,
      },
      orderBy: { createdAt: "desc" },
      include: {
        project: {
          select: { id: true, title: true },
        },
        replies: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    const feedback = facultyComments.map((comment) => ({
      id: comment.id,
      projectId: comment.projectId,
      projectTitle: comment.project.title,
      facultyName: comment.authorName,
      content: comment.content,
      rating: comment.rating,
      replied: comment.replies.length > 0,
      replies: comment.replies,
      createdAt: comment.createdAt,
    }));

    return NextResponse.json(feedback);
  } catch (error) {
    console.error("Feedback GET error:", error);
    return NextResponse.json({ error: "Failed to fetch feedback" }, { status: 500 });
  }
}
