import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ─── Algorithmic AI Engine ────────────────────────────────────────────────────

function scoreKeywords(text: string, keywords: string[]): number {
  const lower = text.toLowerCase();
  return keywords.filter((k) => lower.includes(k.toLowerCase())).length;
}

function generateAiReview(project: {
  title: string;
  description: string;
  techStack: string;
  tags: string;
  githubUrl: string;
  liveUrl: string;
}) {
  const desc = project.description || "";
  const title = project.title || "";
  const techRaw = (() => { try { return JSON.parse(project.techStack); } catch { return []; } })();
  const tech: string[] = Array.isArray(techRaw) ? techRaw : [];
  const fullText = `${title} ${desc} ${tech.join(" ")}`;

  // UI Score — based on design/UI keywords in description
  const uiKeywords = ["ui", "ux", "design", "interface", "responsive", "mobile", "dashboard", "tailwind", "css", "styled", "animation", "figma", "bootstrap", "material"];
  const uiRaw = scoreKeywords(fullText, uiKeywords);
  const uiScore = Math.min(10, Math.max(4, uiRaw * 2 + (project.liveUrl ? 2 : 0)));

  // Logic Score — based on tech complexity
  const logicKeywords = ["api", "backend", "database", "auth", "jwt", "algorithm", "ml", "ai", "neural", "model", "crud", "rest", "graphql", "websocket", "redis", "kafka", "microservice", "docker"];
  const logicRaw = scoreKeywords(fullText, logicKeywords);
  const logicScore = Math.min(10, Math.max(4, logicRaw * 1.5 + tech.length));

  // Innovation Score — based on trending/unique tech
  const innovKeywords = ["blockchain", "nft", "web3", "ai", "ml", "deep learning", "ar", "vr", "iot", "embedded", "gpt", "llm", "generative", "decentralized", "smart contract", "recommendation", "nlp"];
  const innovRaw = scoreKeywords(fullText, innovKeywords);
  const innovScore = Math.min(10, Math.max(3, innovRaw * 2.5 + (desc.length > 200 ? 1 : 0)));

  const totalScore = Math.round((uiScore + logicScore + innovScore) / 3);

  // Auto Tags
  const tagMap: Record<string, string[]> = {
    "AI/ML": ["ai", "ml", "machine learning", "deep learning", "neural", "nlp", "gpt", "llm", "tensorflow", "pytorch"],
    "Web Dev": ["react", "next", "vue", "angular", "html", "css", "javascript", "typescript", "tailwind", "bootstrap"],
    "Blockchain": ["blockchain", "web3", "nft", "solidity", "ethereum", "smart contract", "defi", "crypto"],
    "Mobile": ["react native", "flutter", "android", "ios", "mobile", "expo", "swift", "kotlin"],
    "Database": ["mysql", "postgres", "mongodb", "redis", "sqlite", "supabase", "firebase", "prisma"],
    "DevOps": ["docker", "kubernetes", "ci/cd", "github actions", "nginx", "aws", "cloud", "deployment"],
    "IoT": ["iot", "raspberry", "arduino", "embedded", "sensor", "hardware"],
    "AR/VR": ["ar", "vr", "augmented", "virtual reality", "unity", "three.js"],
    "Security": ["auth", "jwt", "encryption", "oauth", "security", "vulnerability"],
    "Analytics": ["analytics", "dashboard", "visualization", "chart", "graph", "bi", "data"],
  };

  const autoTags: string[] = [];
  for (const [tag, keywords] of Object.entries(tagMap)) {
    if (scoreKeywords(fullText, keywords) > 0) autoTags.push(tag);
  }

  // Suggestions
  const suggestions: Array<{ priority: string; text: string }> = [];
  if (!project.githubUrl) suggestions.push({ priority: "High", text: "Add a GitHub repository link to showcase your source code to evaluators." });
  if (!project.liveUrl && !project.githubUrl.includes("vercel")) suggestions.push({ priority: "High", text: "Add a live demo URL so faculty can interact with your project directly." });
  if (desc.length < 100) suggestions.push({ priority: "High", text: "Expand your project description (aim for 200+ words) to explain the problem you solved and your approach." });
  if (tech.length < 3) suggestions.push({ priority: "Medium", text: "List all technologies used (frontend, backend, database) to demonstrate full-stack skills." });
  if (!autoTags.includes("AI/ML")) suggestions.push({ priority: "Low", text: "Consider adding an AI/ML component to increase innovation score and stand out in the leaderboard." });
  if (uiScore < 7) suggestions.push({ priority: "Medium", text: "Include screenshots or UI design mockups to demonstrate visual quality of your project." });
  if (logicScore < 7) suggestions.push({ priority: "Medium", text: "Describe the core algorithm or data flow to highlight technical complexity." });

  // Auto Summary (2 sentences)
  const techPreview = tech.slice(0, 3).join(", ") || "modern technologies";
  const tagPreview = autoTags.slice(0, 2).join(" and ") || "software development";
  const summary = `${title} is a ${tagPreview} project built with ${techPreview}. ${
    desc.length > 50
      ? desc.slice(0, 120).replace(/\s+\S*$/, "") + "..."
      : "This project demonstrates practical application of BCA and computer science principles."
  }`;

  return {
    totalScore,
    uiScore: Math.round(uiScore),
    logicScore: Math.round(logicScore),
    innovationScore: Math.round(innovScore),
    suggestions,
    tags: autoTags,
    summary,
  };
}

// ─── GET: Get latest AI review for a project ─────────────────────────────────
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("projectId");

  if (!projectId) {
    return NextResponse.json({ error: "projectId required" }, { status: 400 });
  }

  const review = await prisma.aiReview.findFirst({
    where: { projectId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(review || null);
}

// ─── POST: Run AI review on a project ────────────────────────────────────────
export async function POST(req: Request) {
  try {
    const currentStudent = await prisma.student.findFirst();
    const studentId = currentStudent?.id;
    if (!studentId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { projectId } = await req.json();
    if (!projectId) return NextResponse.json({ error: "projectId required" }, { status: 400 });

    const project = await prisma.project.findUnique({
      where: { id: projectId, studentId },
    });
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

    const result = generateAiReview(project);

    // Save to DB
    const review = await prisma.aiReview.create({
      data: {
        projectId,
        totalScore: result.totalScore,
        uiScore: result.uiScore,
        logicScore: result.logicScore,
        innovationScore: result.innovationScore,
        suggestions: JSON.stringify(result.suggestions),
        tags: JSON.stringify(result.tags),
        summary: result.summary,
      },
    });

    // Update project's aiScore, aiSummary, aiTags
    await prisma.project.update({
      where: { id: projectId },
      data: {
        aiScore: result.totalScore,
        aiSummary: result.summary,
        aiTags: JSON.stringify(result.tags),
      },
    });

    // Award points for first review
    const existingReviews = await prisma.aiReview.count({ where: { projectId } });
    if (existingReviews === 1) {
      await prisma.student.update({ where: { id: studentId }, data: { points: { increment: 10 } } });
      await prisma.pointsLog.create({ data: { studentId, points: 10, reason: "First AI review on a project" } });
    }

    return NextResponse.json({ ...review, ...result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
