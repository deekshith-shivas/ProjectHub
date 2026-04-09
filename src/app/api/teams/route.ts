import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const teams = await db.team.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        leader: {
          select: { id: true, name: true, avatar: true, usn: true, department: true },
        },
        members: {
          include: {
            student: {
              select: { id: true, name: true, avatar: true, usn: true, department: true },
            },
          },
          orderBy: { joinedAt: "asc" },
        },
        projects: {
          select: { id: true, title: true, status: true },
        },
      },
    });

    return NextResponse.json(teams);
  } catch (error) {
    console.error("Teams GET error:", error);
    return NextResponse.json({ error: "Failed to fetch teams" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const body = await request.json();
    const { name, description, projectId, memberIds } = body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Team name is required" }, { status: 400 });
    }

    const team = await db.team.create({
      data: {
        name: name.trim(),
        description: description || "",
        leaderId: currentStudent.id,
        ...(projectId ? { projects: { connect: { id: projectId } } } : {}),
      },
      include: {
        leader: {
          select: { id: true, name: true, avatar: true, usn: true },
        },
        members: {
          include: {
            student: {
              select: { id: true, name: true, avatar: true, usn: true },
            },
          },
        },
        projects: {
          select: { id: true, title: true, status: true },
        },
      },
    });

    // Add leader as a team member with role "leader"
    await db.teamMember.create({
      data: {
        teamId: team.id,
        studentId: currentStudent.id,
        role: "leader",
      },
    });

    // Add other members
    if (Array.isArray(memberIds) && memberIds.length > 0) {
      for (const studentId of memberIds) {
        if (studentId !== currentStudent.id) {
          await db.teamMember.create({
            data: {
              teamId: team.id,
              studentId,
              role: "member",
            },
          });
        }
      }
    }

    return NextResponse.json(team, { status: 201 });
  } catch (error) {
    console.error("Teams POST error:", error);
    return NextResponse.json({ error: "Failed to create team" }, { status: 500 });
  }
}
