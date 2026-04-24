import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// PATCH: Update demo URL and auto-check status
export async function PATCH(req: Request) {
  try {
    const cookieStore = await cookies();
    const studentId = cookieStore.get("ph_student_id")?.value;
    if (!studentId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { projectId, demoUrl } = await req.json();
    if (!projectId) return NextResponse.json({ error: "projectId required" }, { status: 400 });

    const project = await prisma.project.findUnique({ where: { id: projectId, studentId } });
    if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });

    let demoStatus = "offline";
    if (demoUrl) {
      try {
        const check = await fetch(demoUrl, { method: "HEAD", signal: AbortSignal.timeout(5000) });
        demoStatus = check.ok ? "live" : "offline";
      } catch {
        demoStatus = "offline";
      }
    }

    await prisma.project.update({ where: { id: projectId }, data: { demoUrl: demoUrl || "", demoStatus } });

    return NextResponse.json({ success: true, demoStatus });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
