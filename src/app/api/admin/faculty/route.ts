import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const faculty = await db.faculty.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json(faculty);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch faculty" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, department, specialization, role } = body;
    
    const newFaculty = await db.faculty.create({
      data: { name, email, department, specialization, role }
    });
    
    return NextResponse.json(newFaculty);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to add faculty" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    await db.faculty.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
