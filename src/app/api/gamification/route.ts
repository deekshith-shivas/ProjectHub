import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const BADGE_DEFINITIONS: Record<string, { name: string; icon: string; description: string; color: string; requirement: string }> = {
  first_project: { name: "Pioneer", icon: "🚀", description: "Submitted your first project", color: "violet", requirement: "Submit 1 project" },
  top_contributor: { name: "Top Contributor", icon: "🥇", description: "Reached #1 on the leaderboard", color: "amber", requirement: "Reach rank #1" },
  fast_submitter: { name: "Fast Submitter", icon: "⚡", description: "Submitted a project within 24h of registration", color: "cyan", requirement: "Submit within 24h of joining" },
  innovator: { name: "Innovator", icon: "💡", description: "Received an AI innovation score of 9+", color: "emerald", requirement: "AI Innovation score ≥ 9" },
  team_player: { name: "Team Player", icon: "🤝", description: "Joined or led a team", color: "blue", requirement: "Join or create a team" },
  approved_project: { name: "Approved!", icon: "✅", description: "Got a project approved by faculty", color: "green", requirement: "Get 1 project approved" },
  five_projects: { name: "Prolific Creator", icon: "📁", description: "Submitted 5+ projects", color: "purple", requirement: "Submit 5 projects" },
  popular_project: { name: "Trending", icon: "🔥", description: "A project reached 50+ views", color: "orange", requirement: "50+ views on any project" },
  ai_reviewer: { name: "AI Analyst", icon: "🤖", description: "Used AI reviewer on all projects", color: "pink", requirement: "Review all your projects with AI" },
  version_master: { name: "Version Master", icon: "📂", description: "Created 5+ version snapshots", color: "teal", requirement: "Create 5 version snapshots" },
  high_achiever: { name: "High Achiever", icon: "🏆", description: "Scored 9+ by faculty", color: "gold", requirement: "Faculty score ≥ 9/10" },
  resume_built: { name: "Career Ready", icon: "📄", description: "Generated your resume from projects", color: "slate", requirement: "Export resume once" },
};

async function ensureBadgeExists(key: string) {
  const def = BADGE_DEFINITIONS[key];
  if (!def) return null;
  return prisma.badge.upsert({
    where: { key },
    update: {},
    create: { key, ...def },
  });
}

async function awardBadge(studentId: string, badgeKey: string) {
  const badge = await ensureBadgeExists(badgeKey);
  if (!badge) return;
  try {
    await prisma.studentBadge.create({ data: { studentId, badgeId: badge.id } });
    // Award 50 points per badge
    await prisma.student.update({ where: { id: studentId }, data: { points: { increment: 50 } } });
    await prisma.pointsLog.create({ data: { studentId, points: 50, reason: `Badge earned: ${badge.name}` } });
    // Create notification
    await prisma.notification.create({
      data: { studentId, title: `Badge Earned: ${badge.name}`, message: `You earned the ${badge.icon} ${badge.name} badge! +50 points`, type: "badge" },
    });
  } catch {
    // Already awarded (unique constraint)
  }
}

// POST: Award points for an action
export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const studentId = cookieStore.get("ph_student_id")?.value;
    if (!studentId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { action } = await req.json();

    let points = 0;
    let reason = "";

    switch (action) {
      case "submit_project": points = 20; reason = "Submitted a project"; break;
      case "project_approved": points = 100; reason = "Project approved by faculty"; break;
      case "project_liked": points = 5; reason = "Someone liked your project"; break;
      case "got_comment": points = 3; reason = "Received a comment on your project"; break;
      case "team_joined": points = 15; reason = "Joined a team"; break;
      case "resume_built": points = 25; reason = "Built your resume"; break;
      case "ai_review": points = 10; reason = "Ran AI review on a project"; break;
      case "version_created": points = 5; reason = "Created a version snapshot"; break;
      default: return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }

    await prisma.student.update({ where: { id: studentId }, data: { points: { increment: points } } });
    await prisma.pointsLog.create({ data: { studentId, points, reason } });

    // Check badge conditions
    const student = await prisma.student.findUnique({ where: { id: studentId }, select: { points: true, createdAt: true } });
    const projects = await prisma.project.findMany({ where: { studentId }, include: { likes: true, aiReviews: true } });
    const teams = await prisma.teamMember.count({ where: { studentId } });
    const versions = await prisma.projectVersion.count({ where: { projectId: { in: projects.map((p) => p.id) } } });
    const earnedBadgeKeys = (await prisma.studentBadge.findMany({ where: { studentId }, include: { badge: true } })).map((eb) => eb.badge.key);

    if (!earnedBadgeKeys.includes("first_project") && projects.length >= 1) await awardBadge(studentId, "first_project");
    if (!earnedBadgeKeys.includes("five_projects") && projects.length >= 5) await awardBadge(studentId, "five_projects");
    if (!earnedBadgeKeys.includes("approved_project") && projects.some((p) => p.status === "approved")) await awardBadge(studentId, "approved_project");
    if (!earnedBadgeKeys.includes("popular_project") && projects.some((p) => p.views >= 50)) await awardBadge(studentId, "popular_project");
    if (!earnedBadgeKeys.includes("team_player") && teams >= 1) await awardBadge(studentId, "team_player");
    if (!earnedBadgeKeys.includes("version_master") && versions >= 5) await awardBadge(studentId, "version_master");
    if (!earnedBadgeKeys.includes("resume_built") && action === "resume_built") await awardBadge(studentId, "resume_built");
    if (!earnedBadgeKeys.includes("innovator") && projects.some((p) => p.aiReviews.some((r) => r.innovationScore >= 9))) await awardBadge(studentId, "innovator");

    // Update level
    const totalPoints = (student?.points ?? 0) + points;
    let newLevel = "Beginner";
    if (totalPoints >= 1000) newLevel = "Elite";
    else if (totalPoints >= 500) newLevel = "Pro";
    else if (totalPoints >= 250) newLevel = "Developer";
    else if (totalPoints >= 100) newLevel = "Explorer";
    await prisma.student.update({ where: { id: studentId }, data: { level: newLevel } });

    return NextResponse.json({ success: true, points, reason, totalPoints });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
