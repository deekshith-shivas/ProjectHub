import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const { password: _password, ...profile } = currentStudent;
    return NextResponse.json(profile);
  } catch (error) {
    console.error("Profile GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const body = await request.json();
    const { name, bio, skills, department, year } = body;

    const updated = await db.student.update({
      where: { id: currentStudent.id },
      data: {
        ...(name !== undefined && { name: name.trim() }),
        ...(bio !== undefined && { bio }),
        ...(skills !== undefined && { skills }),
        ...(department !== undefined && { department }),
        ...(year !== undefined && { year }),
      },
    });

    const { password: _password, ...profile } = updated;
    return NextResponse.json(profile);
  } catch (error) {
    console.error("Profile PUT error:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
