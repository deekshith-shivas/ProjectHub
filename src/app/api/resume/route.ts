import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const currentStudent = await prisma.student.findFirst();
    const studentId = currentStudent?.id;
    if (!studentId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const student = await prisma.student.findUnique({
      where: { id: studentId },
      select: { name: true, usn: true, email: true, department: true, year: true, semester: true, batch: true, institution: true, bio: true, skills: true, points: true, level: true },
    });
    if (!student) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const projects = await prisma.project.findMany({
      where: { studentId, status: "approved" },
      include: { likes: true, bookmarks: true, comments: true },
      orderBy: { createdAt: "desc" },
    });

    const badges = await prisma.studentBadge.findMany({
      where: { studentId },
      include: { badge: true },
    });

    const skills: string[] = (() => { try { return JSON.parse(student.skills || "[]"); } catch { return []; } })();

    const resumeData = {
      personal: {
        name: student.name,
        email: student.email,
        usn: student.usn,
        phone: "",
        department: student.department,
        year: student.year,
        semester: student.semester,
        batch: student.batch,
        institution: student.institution,
        bio: student.bio,
      },
      skills,
      projects: projects.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        techStack: (() => { try { return JSON.parse(p.techStack); } catch { return []; } })(),
        tags: (() => { try { return JSON.parse(p.tags); } catch { return []; } })(),
        githubUrl: p.githubUrl,
        liveUrl: p.liveUrl,
        status: p.status,
        aiSummary: p.aiSummary,
        createdAt: p.createdAt,
        likesCount: p.likes.length,
        views: p.views,
      })),
      achievements: {
        points: student.points,
        level: student.level,
        badges: badges.map((eb) => ({ name: eb.badge.name, icon: eb.badge.icon })),
        totalProjects: projects.length,
      },
      generatedAt: new Date().toISOString(),
    };

    return NextResponse.json(resumeData);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// POST: Log a resume export event
export async function POST() {
  try {
    const currentStudent = await prisma.student.findFirst();
    const studentId = currentStudent?.id;
    if (!studentId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await prisma.resumeExport.create({ data: { studentId } });

    // Trigger gamification
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/gamification`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: `ph_student_id=${studentId}` },
      body: JSON.stringify({ action: "resume_built" }),
    }).catch(() => {});

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
