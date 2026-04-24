import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, isFaculty } from "@/lib/auth";

export async function GET() {
  try {
    const { userId, role } = await getSession();
    if (!userId || !isFaculty(role)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const faculty = await db.faculty.findUnique({
      where: { id: userId }
    });

    if (!faculty) {
      return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
    }

    const { password: _password, ...profile } = faculty;
    return NextResponse.json(profile);
  } catch (error) {
    console.error("Faculty Profile GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch faculty profile" },
      { status: 500 }
    );
  }
}
