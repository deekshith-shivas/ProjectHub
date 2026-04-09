import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const projects = await db.project.findMany({
      where: { studentId: currentStudent.id },
      orderBy: { createdAt: "desc" },
    });

    const totalProjects = projects.length;
    const submitted = projects.filter((p) => p.status === "submitted").length;
    const pending = projects.filter((p) => p.status === "draft").length;
    const approved = projects.filter((p) => p.status === "approved").length;
    const rejected = projects.filter((p) => p.status === "rejected").length;
    const underReview = projects.filter((p) => p.status === "under_review").length;

    const teamCount = await db.teamMember.count({
      where: { studentId: currentStudent.id },
    }) + await db.team.count({
      where: { leaderId: currentStudent.id },
    });

    const recentProjects = projects.slice(0, 3).map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      status: p.status,
      techStack: p.techStack,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
    }));

    const smartInsights: string[] = [];
    if (pending > 0) {
      smartInsights.push(`You have ${pending} pending submission${pending > 1 ? "s" : ""} that need attention.`);
    }
    if (submitted > 0) {
      smartInsights.push(`${submitted} project${submitted > 1 ? "s are" : " is"} submitted and awaiting review.`);
    }
    if (approved > 0) {
      smartInsights.push(`${approved} of your project${approved > 1 ? "s have" : " has"} been approved!`);
    }
    if (rejected > 0) {
      smartInsights.push(`${rejected} project${rejected > 1 ? "s were" : " was"} rejected — consider revising and resubmitting.`);
    }
    if (totalProjects === 0) {
      smartInsights.push("You haven't created any projects yet. Start by adding your first project!");
    }

    return NextResponse.json({
      totalProjects,
      submitted,
      pending,
      approved,
      rejected,
      underReview,
      teamCount,
      profileCompletion: currentStudent.profileCompleted,
      recentProjects,
      smartInsights,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
