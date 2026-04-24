import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { role } = await getSession();

    if (role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { facultyId } = await request.json();

    if (!facultyId) {
      return NextResponse.json({ error: "Faculty ID is required" }, { status: 400 });
    }

    const project = await db.project.update({
      where: { id },
      data: {
        facultyId,
        status: "Assigned to Faculty",
      } as any,
      include: { student: true, faculty: true } as any,
    });

    // Create notification for Faculty
    await db.notification.create({
      data: {
        facultyId,
        title: "New Project Assigned",
        message: `You have been assigned to review project: ${project.title} by ${(project as any).student.name}.`,
        type: "info",
      },
    });

    // Create notification for Student
    await db.notification.create({
      data: {
        studentId: (project as any).studentId,
        title: "Project Assigned to Faculty",
        message: `Your project "${project.title}" has been assigned to ${(project as any).faculty?.name} for review.`,
        type: "info",
      },
    });

    return NextResponse.json(project);
  } catch (error) {
    console.error("Assignment error:", error);
    return NextResponse.json(
      { error: "Failed to assign project" },
      { status: 500 }
    );
  }
}
