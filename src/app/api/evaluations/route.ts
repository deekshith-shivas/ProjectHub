import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PUT(req: Request) {
  try {
    const { projectId, status, feedback, grade, scores, badges } = await req.json();

    if (!projectId || !status) {
      return NextResponse.json({ error: "Missing properties" }, { status: 400 });
    }

    // Determine the storage grade (if scores provided, use calculated grade)
    let finalGrade = grade || "";
    if (scores && typeof scores === "object") {
      finalGrade = JSON.stringify({
        total: grade, // Assuming total is passed as grade
        breakdown: scores,
        badges: badges || []
      });
    }

    // Update project status and evaluation data
    const updatedProject = await db.project.update({
      where: { id: projectId },
      data: { 
        status: status,
        grade: finalGrade,
        feedback: feedback || ""
      } as any
    });

    // Update submission 
    await db.submission.updateMany({
      where: { projectId: projectId },
      data: { status: status, facultyFeedback: feedback, reviewedAt: new Date() }
    });

    // Determine Notification Type
    let nType = "success";
    if (status === "Changes") nType = "warning";
    if (status === "Rejected") nType = "error";

    // Notify student
    await db.notification.create({
      data: {
        studentId: updatedProject.studentId,
        title: `Project ${status}: ${updatedProject.title}`,
        message: feedback ? `Faculty: ${feedback}` : `Your project status has been updated.`,
        type: nType
      }
    });

    return NextResponse.json({ success: true, project: updatedProject });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
