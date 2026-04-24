import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isFaculty } from "@/lib/auth";

export async function GET() {
  try {
    const { userId, role } = await getSession();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const asFaculty = isFaculty(role);
    const notifications = await db.notification.findMany({
      where: asFaculty ? { facultyId: userId } : { studentId: userId },
      orderBy: { createdAt: "desc" },
    });

    const unreadCount = await db.notification.count({
      where: asFaculty
        ? { facultyId: userId, isRead: false }
        : { studentId: userId, isRead: false },
    });

    return NextResponse.json({ notifications, unreadCount });
  } catch (error) {
    console.error("Notifications error:", error);
    return NextResponse.json(
      { error: "Failed to fetch notifications" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const { userId, role } = await getSession();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await req.json();
    const asFaculty = isFaculty(role);

    const notif = await db.notification.updateMany({
      where: asFaculty ? { id, facultyId: userId } : { id, studentId: userId },
      data: { isRead: true },
    });

    return NextResponse.json(notif);
  } catch (error) {
    console.error("Notification update error:", error);
    return NextResponse.json(
      { error: "Failed to update notification" },
      { status: 500 }
    );
  }
}

export async function PUT() {
  try {
    const { userId, role } = await getSession();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const asFaculty = isFaculty(role);
    const result = await db.notification.updateMany({
      where: {
        ...(asFaculty ? { facultyId: userId } : { studentId: userId }),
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
