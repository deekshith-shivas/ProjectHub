import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// POST — approve or reject a project (admin action)
export async function POST(req: Request) {
  try {
    const { projectId, action } = await req.json();
    if (!projectId || !action) return NextResponse.json({ error: "Missing projectId or action" }, { status: 400 });

    const newStatus = action === "approve" ? "Approved" : "Rejected";

    const project = await db.project.update({
      where: { id: projectId },
      data: { status: newStatus },
      include: { student: true }
    });

    // Update latest submission status too
    await db.submission.updateMany({
      where: { projectId },
      data: { status: newStatus, reviewedAt: new Date() }
    });

    // Notify the student
    await db.notification.create({
      data: {
        studentId: project.studentId,
        title: `Project ${newStatus}: ${project.title}`,
        message: `Your project has been ${newStatus.toLowerCase()} by the admin.`,
        type: newStatus === "Approved" ? "success" : "error"
      }
    });

    return NextResponse.json({ success: true, project });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Action failed" }, { status: 500 });
  }
}

// DELETE — remove a project
export async function DELETE(req: Request) {
  try {
    const { projectId } = await req.json();
    await db.submission.deleteMany({ where: { projectId } });
    await db.project.delete({ where: { id: projectId } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
