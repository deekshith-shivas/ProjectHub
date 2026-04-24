import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// POST — create a new student manually
export async function POST(req: Request) {
  try {
    const { name, email, usn, department, batch } = await req.json();
    
    const student = await db.student.create({
      data: {
        name,
        email,
        usn,
        department,
        batch,
        password: "demo123", // default password
      }
    });

    return NextResponse.json(student);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Create failed" }, { status: 500 });
  }
}

// PATCH — block/unblock a student
export async function PATCH(req: Request) {
  try {
    const { studentId, action } = await req.json();
    // We use a workaround — prefix blocked students' email with "blocked_"
    const student = await db.student.findUnique({ where: { id: studentId } });
    if (!student) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const isBlocked = student.email.startsWith("blocked_");
    const newEmail = isBlocked ? student.email.replace("blocked_", "") : `blocked_${student.email}`;
    await db.student.update({ where: { id: studentId }, data: { email: newEmail } });

    return NextResponse.json({ success: true, blocked: !isBlocked });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Action failed" }, { status: 500 });
  }
}

// DELETE — permanently remove a student and all their data
export async function DELETE(req: Request) {
  try {
    const { studentId } = await req.json();

    const projects = await db.project.findMany({ where: { studentId } });
    for (const p of projects) {
      await db.submission.deleteMany({ where: { projectId: p.id } });
      await db.comment.deleteMany({ where: { projectId: p.id } });
      await db.like.deleteMany({ where: { projectId: p.id } });
      await db.bookmark.deleteMany({ where: { projectId: p.id } });
    }
    await db.project.deleteMany({ where: { studentId } });
    await db.notification.deleteMany({ where: { studentId } });
    await db.teamMember.deleteMany({ where: { studentId } });
    await db.student.delete({ where: { id: studentId } });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
