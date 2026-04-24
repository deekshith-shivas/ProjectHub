import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET: Fetch all versions for a project
export async function GET(req: Request) {
  try {
    const currentStudent = await prisma.student.findFirst();
    const studentId = currentStudent?.id;
    if (!studentId) return NextResponse.json({ error: "No student found" }, { status: 404 });

    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get("projectId");
    if (!projectId) return NextResponse.json({ error: "projectId required" }, { status: 400 });

    // Verify ownership
    const project = await prisma.project.findUnique({ where: { id: projectId, studentId } });
    if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const versions = await prisma.projectVersion.findMany({
      where: { projectId },
      orderBy: { versionNum: "desc" },
    });

    return NextResponse.json(versions);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// POST: Create a new version snapshot
export async function POST(req: Request) {
  try {
    const currentStudent = await prisma.student.findFirst();
    const studentId = currentStudent?.id;
    if (!studentId) return NextResponse.json({ error: "No student found" }, { status: 404 });

    const { projectId, message } = await req.json();
    if (!projectId) return NextResponse.json({ error: "projectId required" }, { status: 400 });

    const project = await prisma.project.findUnique({ where: { id: projectId, studentId } });
    if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });

    // Get latest version number
    const latestVersion = await prisma.projectVersion.findFirst({
      where: { projectId },
      orderBy: { versionNum: "desc" },
    });
    const nextVersion = (latestVersion?.versionNum ?? 0) + 1;

    const version = await prisma.projectVersion.create({
      data: {
        projectId,
        versionNum: nextVersion,
        title: project.title,
        description: project.description,
        techStack: project.techStack,
        tags: project.tags,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
        message: message || `v${nextVersion} snapshot`,
      },
    });

    // Award points for first version
    if (nextVersion === 1) {
      await prisma.student.update({ where: { id: studentId }, data: { points: { increment: 5 } } });
      await prisma.pointsLog.create({ data: { studentId, points: 5, reason: "Created first project version snapshot" } });
    }

    return NextResponse.json(version);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// PATCH: Restore a version (overwrites current project)
export async function PATCH(req: Request) {
  try {
    const currentStudent = await prisma.student.findFirst();
    const studentId = currentStudent?.id;
    if (!studentId) return NextResponse.json({ error: "No student found" }, { status: 404 });

    const { versionId } = await req.json();
    if (!versionId) return NextResponse.json({ error: "versionId required" }, { status: 400 });

    const version = await prisma.projectVersion.findUnique({ where: { id: versionId } });
    if (!version) return NextResponse.json({ error: "Version not found" }, { status: 404 });

    // Verify ownership
    const project = await prisma.project.findUnique({ where: { id: version.projectId, studentId } });
    if (!project) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });

    // Restore
    await prisma.project.update({
      where: { id: version.projectId },
      data: {
        title: version.title,
        description: version.description,
        techStack: version.techStack,
        tags: version.tags,
        liveUrl: version.liveUrl,
        githubUrl: version.githubUrl,
      },
    });

    return NextResponse.json({ success: true, message: `Restored to v${version.versionNum}` });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
