import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

// GET: Fetch messages for a team
export async function GET(req: Request) {
  try {
    const { userId: studentId } = await getSession();
    if (!studentId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const teamId = searchParams.get("teamId");
    if (!teamId) return NextResponse.json({ error: "teamId required" }, { status: 400 });

    // Verify membership
    const membership = await db.teamMember.findFirst({ where: { teamId, studentId } });
    const leadership = await db.team.findFirst({ where: { id: teamId, leaderId: studentId } });
    if (!membership && !leadership) return NextResponse.json({ error: "Not a team member" }, { status: 403 });

    const messages = await db.teamMessage.findMany({
      where: { teamId },
      orderBy: { createdAt: "asc" },
      take: 100,
    });

    return NextResponse.json(messages);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// POST: Send a message
export async function POST(req: Request) {
  try {
    const { userId: studentId } = await getSession();
    if (!studentId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { teamId, content, messageType = "text" } = await req.json();
    if (!teamId || !content) return NextResponse.json({ error: "teamId and content required" }, { status: 400 });

    const student = await db.student.findUnique({ where: { id: studentId }, select: { name: true } });
    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });

    const message = await db.teamMessage.create({
      data: { teamId, studentId, senderName: student.name, content, messageType },
    });

    return NextResponse.json(message);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
