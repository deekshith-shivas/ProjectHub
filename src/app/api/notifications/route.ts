import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const [notifications, unreadCount] = await Promise.all([
      db.notification.findMany({
        where: { studentId: currentStudent.id },
        orderBy: { createdAt: "desc" },
      }),
      db.notification.count({
        where: {
          studentId: currentStudent.id,
          isRead: false,
        },
      }),
    ]);

    return NextResponse.json({ notifications, unreadCount });
  } catch (error) {
    console.error("Notifications GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch notifications" },
      { status: 500 }
    );
  }
}

export async function PUT() {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const result = await db.notification.updateMany({
      where: {
        studentId: currentStudent.id,
        isRead: false,
      },
      data: { isRead: true },
    });

    return NextResponse.json({ updated: result.count });
  } catch (error) {
    console.error("Notifications mark-all-read error:", error);
    return NextResponse.json(
      { error: "Failed to mark all as read" },
      { status: 500 }
    );
  }
}
