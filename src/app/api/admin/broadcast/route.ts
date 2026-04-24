import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const { role } = await getSession();
    if (role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const history = await db.broadcastHistory.findMany({
      orderBy: { createdAt: "desc" },
      take: 20
    });
    return NextResponse.json(history);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { role } = await getSession();
    if (role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { target, title, message, type, senderName } = await req.json();

    // 1. Log the broadcast
    const broadcast = await db.broadcastHistory.create({
      data: { target, title, message, type, senderName }
    });

    // 2. Dispatch notifications based on target
    if (target === "all" || target === "students") {
      const students = await db.student.findMany({ select: { id: true } });
      await Promise.all(students.map(s => 
        db.notification.create({
          data: { studentId: s.id, title, message, type }
        })
      ));
    }

    if (target === "all" || target === "faculty") {
      const faculty = await db.faculty.findMany({ select: { id: true } });
      await Promise.all(faculty.map(f => 
        db.notification.create({
          data: { facultyId: f.id, title, message, type }
        })
      ));
    }

    return NextResponse.json(broadcast);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Broadcast failed" }, { status: 500 });
  }
}
