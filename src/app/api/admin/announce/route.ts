import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// POST — publish a new announcement
export async function POST(req: Request) {
  try {
    const { title, message, priority } = await req.json();
    if (!title || !message) return NextResponse.json({ error: "Title and message required" }, { status: 400 });

    const ann = await db.announcement.create({
      data: { title, message, priority: priority || "normal", authorName: "Super Admin" }
    });

    // Notify all students
    const students = await db.student.findMany({ select: { id: true } });
    await db.notification.createMany({
      data: students.map(s => ({
        studentId: s.id,
        title: `📢 ${title}`,
        message,
        type: priority === "urgent" ? "error" : priority === "important" ? "warning" : "info"
      }))
    });

    return NextResponse.json({ success: true, announcement: ann });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to post announcement" }, { status: 500 });
  }
}
