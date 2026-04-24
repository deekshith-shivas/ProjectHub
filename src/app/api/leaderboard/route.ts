import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const students = await db.student.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        projects: {
          include: {
            _count: {
              select: { likes: true, bookmarks: true, comments: true },
            },
          },
        },
      },
    });

    // Build leaderboard: rank by total project score (views + likes*3 + bookmarks*5 + comments*2)
    const leaderboard = students.map((student) => {
      const projectCount = student.projects.length;
      const totalViews = student.projects.reduce((sum, p) => sum + p.views, 0);
      const totalLikes = student.projects.reduce((sum, p) => sum + p._count.likes, 0);
      const totalBookmarks = student.projects.reduce((sum, p) => sum + p._count.bookmarks, 0);
      const totalComments = student.projects.reduce((sum, p) => sum + p._count.comments, 0);

      // Score calculation
      const score = totalViews + totalLikes * 3 + totalBookmarks * 5 + totalComments * 2;

      return {
        id: student.id,
        name: student.name,
        usn: student.usn,
        department: student.department,
        avatar: student.avatar,
        projectCount,
        score,
        totalViews,
        totalLikes,
        totalBookmarks,
        totalComments,
      };
    });

    // Sort by score descending
    leaderboard.sort((a, b) => b.score - a.score);

    const fullLeaderboard = leaderboard.map((entry, index) => ({
      ...entry,
      rank: index + 1
    }));

    // Get the first student as "current student"
    const currentStudent = students[0];
    const myRank = currentStudent
      ? fullLeaderboard.find((e) => e.id === currentStudent.id)
      : null;
    const classAverage = fullLeaderboard.length > 0
      ? Math.round(fullLeaderboard.reduce((sum, e) => sum + e.score, 0) / fullLeaderboard.length)
      : 0;

    return NextResponse.json({
      leaderboard: fullLeaderboard,
      myRank: myRank ? { rank: myRank.rank, score: myRank.score } : null,
      classAverage,
      totalStudents: fullLeaderboard.length,
    });
  } catch (error) {
    console.error("Leaderboard GET error:", error);
    return NextResponse.json({ error: "Failed to fetch leaderboard" }, { status: 500 });
  }
}
