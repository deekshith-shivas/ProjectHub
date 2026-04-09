import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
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
      include: {
        _count: {
          select: {
            likes: true,
            bookmarks: true,
            comments: true,
          },
        },
      },
    });

    return NextResponse.json(
      projects.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        techStack: p.techStack,
        liveUrl: p.liveUrl,
        githubUrl: p.githubUrl,
        tags: p.tags,
        status: p.status,
        views: p.views,
        likeCount: p._count.likes,
        bookmarkCount: p._count.bookmarks,
        commentCount: p._count.comments,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      }))
    );
  } catch (error) {
    console.error("Projects GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const currentStudent = await db.student.findFirst();
    if (!currentStudent) {
      return NextResponse.json({ error: "No student found" }, { status: 404 });
    }

    const body = await request.json();
    const { title, description, techStack, liveUrl, githubUrl, tags, status } = body;

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const project = await db.project.create({
      data: {
        title: title.trim(),
        description: description || "",
        techStack: techStack || "[]",
        liveUrl: liveUrl || "",
        githubUrl: githubUrl || "",
        tags: tags || "[]",
        status: status || "draft",
        studentId: currentStudent.id,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("Projects POST error:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
