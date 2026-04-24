import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const { userId } = await getSession();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const targetUserId = searchParams.get("userId") || userId;
    const status = searchParams.get("status");

    const conditions: any = { userId: targetUserId };
    if (status && status !== "ALL") conditions.status = status;

    const projects = await db.project.findMany({
      where: conditions,
      orderBy: { createdAt: "desc" },
      include: {
        counts: true,
        team: true
      }
    });

    return NextResponse.json({ success: true, projects });
  } catch (error) {
    console.error("Projects GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await getSession();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { title, description, techStack, githubUrl, liveUrl, status } = body;

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const initialStatus = status === "SUBMITTED" ? "SUBMITTED" : "DRAFT";

    const project = await db.project.create({
      data: {
        title,
        description: description || "",
        techStack: techStack || "[]",
        githubUrl: githubUrl || "",
        liveUrl: liveUrl || "",
        userId,
        status: initialStatus,
      },
    });

    await db.projectCounts.create({
      data: { projectId: project.id }
    });

    await db.userCounts.update({
      where: { userId },
      data: { projectCount: { increment: 1 } }
    });

    if (initialStatus === "SUBMITTED") {
       await db.activityLog.create({
         data: { userId, action: "PROJECT_SUBMIT", projectId: project.id, severity: "INFO" }
       });
       // Auto-notify system
       await db.notification.create({
         data: { userId, title: "Project Submitted", message: `Your project ${title} has been submitted for review.`, type: "INFO" }
       });
    } else {
       await db.activityLog.create({
         data: { userId, action: "PROJECT_CREATE", projectId: project.id, severity: "INFO" }
       });
    }

    return NextResponse.json({ success: true, project });
  } catch (error) {
    console.error("Project POST error:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
