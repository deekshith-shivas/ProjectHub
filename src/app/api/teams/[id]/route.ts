import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Delete team members first
    await db.teamMember.deleteMany({ where: { teamId: id } });

    // Disconnect projects from the team
    await db.project.updateMany({
      where: { teamId: id },
      data: { teamId: null },
    });

    // Delete the team
    await db.team.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Team DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete team" }, { status: 500 });
  }
}
