import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ─── Cosine Similarity on tag sets ────────────────────────────────────────────
function tagSimilarity(tagsA: string[], tagsB: string[]): number {
  if (!tagsA.length || !tagsB.length) return 0;
  const setA = new Set(tagsA.map((t) => t.toLowerCase()));
  const setB = new Set(tagsB.map((t) => t.toLowerCase()));
  const intersection = [...setA].filter((t) => setB.has(t)).length;
  return intersection / Math.sqrt(setA.size * setB.size);
}

function parseTags(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET() {
  try {
    const cookieStore = await cookies();
    const studentId = cookieStore.get("ph_student_id")?.value;
    if (!studentId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Get current student's interests
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      select: { skills: true },
    });

    const myProjects = await prisma.project.findMany({
      where: { studentId },
      select: { techStack: true, tags: true, aiTags: true },
    });

    // Build my interest vector
    const myTechTags: string[] = [];
    for (const p of myProjects) {
      myTechTags.push(...parseTags(p.techStack));
      myTechTags.push(...parseTags(p.tags));
      myTechTags.push(...parseTags(p.aiTags));
    }
    if (student) myTechTags.push(...parseTags(student.skills));

    // Get all OTHER students' approved projects
    const allProjects = await prisma.project.findMany({
      where: {
        studentId: { not: studentId },
        status: "approved",
      },
      include: {
        student: { select: { name: true, usn: true, department: true } },
        likes: true,
        bookmarks: true,
      },
      orderBy: { views: "desc" },
      take: 100,
    });

    // Score each project
    const scored = allProjects.map((p) => {
      const pTags = [
        ...parseTags(p.techStack),
        ...parseTags(p.tags),
        ...parseTags(p.aiTags),
      ];
      const similarity = tagSimilarity(myTechTags, pTags);
      const popularityBoost = (p.views * 0.01) + (p.likes.length * 0.05);
      return {
        ...p,
        score: similarity * 10 + popularityBoost,
        matchTags: pTags.slice(0, 4),
      };
    });

    // Sort by score, take top 6
    scored.sort((a, b) => b.score - a.score);
    const recommendations = scored.slice(0, 6).map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description.slice(0, 120),
      techStack: parseTags(p.techStack),
      aiTags: parseTags(p.aiTags),
      matchTags: p.matchTags,
      views: p.views,
      likesCount: p.likes.length,
      studentName: p.student.name,
      department: p.student.department,
      status: p.status,
      score: Math.round(p.score * 10) / 10,
    }));

    return NextResponse.json({ recommendations });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ recommendations: [] });
  }
}
