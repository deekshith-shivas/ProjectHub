import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// All possible badges
const ALL_BADGES = [
  { key: "first_project", name: "Pioneer", icon: "🚀", description: "Submitted your first project", color: "violet", requirement: "Submit 1 project" },
  { key: "top_contributor", name: "Top Contributor", icon: "🥇", description: "Reached #1 on the leaderboard", color: "amber", requirement: "Reach rank #1" },
  { key: "fast_submitter", name: "Fast Submitter", icon: "⚡", description: "Submitted a project within 24h of registration", color: "cyan", requirement: "Submit within 24h of joining" },
  { key: "innovator", name: "Innovator", icon: "💡", description: "Received an AI innovation score of 9+", color: "emerald", requirement: "AI Innovation score ≥ 9" },
  { key: "team_player", name: "Team Player", icon: "🤝", description: "Joined or led a team", color: "blue", requirement: "Join or create a team" },
  { key: "approved_project", name: "Approved!", icon: "✅", description: "Got a project approved by faculty", color: "green", requirement: "Get 1 project approved" },
  { key: "five_projects", name: "Prolific Creator", icon: "📁", description: "Submitted 5+ projects", color: "purple", requirement: "Submit 5 projects" },
  { key: "popular_project", name: "Trending", icon: "🔥", description: "A project reached 50+ views", color: "orange", requirement: "50+ views on any project" },
  { key: "ai_reviewer", name: "AI Analyst", icon: "🤖", description: "Used AI reviewer on all projects", color: "pink", requirement: "Review all your projects with AI" },
  { key: "version_master", name: "Version Master", icon: "📂", description: "Created 5+ version snapshots", color: "teal", requirement: "Create 5 version snapshots" },
  { key: "high_achiever", name: "High Achiever", icon: "🏆", description: "Scored 9+ by faculty", color: "gold", requirement: "Faculty score ≥ 9/10" },
  { key: "resume_built", name: "Career Ready", icon: "📄", description: "Generated your resume from projects", color: "slate", requirement: "Export resume once" },
];

export async function GET() {
  try {
    const currentStudent = await prisma.student.findFirst();
    const studentId = currentStudent?.id;
    if (!studentId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const student = await prisma.student.findUnique({
      where: { id: studentId },
      select: { points: true, level: true },
    });

    const earnedBadges = await prisma.studentBadge.findMany({
      where: { studentId },
      include: { badge: true },
      orderBy: { earnedAt: "desc" },
    });

    const earnedKeys = new Set(earnedBadges.map((eb) => eb.badge.key));

    const pointsLog = await prisma.pointsLog.findMany({
      where: { studentId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    const badges = ALL_BADGES.map((b) => ({
      ...b,
      earned: earnedKeys.has(b.key),
      earnedAt: earnedBadges.find((eb) => eb.badge.key === b.key)?.earnedAt ?? null,
    }));

    // Level thresholds
    const levelConfig = [
      { name: "Beginner", min: 0, max: 100 },
      { name: "Explorer", min: 100, max: 250 },
      { name: "Developer", min: 250, max: 500 },
      { name: "Pro", min: 500, max: 1000 },
      { name: "Elite", min: 1000, max: 9999 },
    ];
    const current = levelConfig.find((l) => (student?.points ?? 0) >= l.min && (student?.points ?? 0) < l.max) ?? levelConfig[0];
    const next = levelConfig[levelConfig.indexOf(current) + 1];

    return NextResponse.json({
      points: student?.points ?? 0,
      level: current.name,
      nextLevel: next?.name ?? "Elite",
      progressToNext: next ? Math.round(((student?.points ?? 0) - current.min) / (next.min - current.min) * 100) : 100,
      badges,
      earnedCount: earnedKeys.size,
      totalBadges: ALL_BADGES.length,
      pointsLog,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
