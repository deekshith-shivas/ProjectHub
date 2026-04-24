import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { setSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password, role } = await req.json();

    if (!email || !password || !role) {
      return NextResponse.json({ error: "Email, password and role are required." }, { status: 400 });
    }

    // ── DB Authentication (Unified User Model) ──────────────────────
    const userRole = role.toUpperCase(); // Ensure uppercase matching (STUDENT, FACULTY, ADMIN)
    const user = await db.user.findUnique({
      where: { email: email.toLowerCase().trim() }
    });

    if (!user) {
      return NextResponse.json({ error: "Account not found." }, { status: 401 });
    }

    // Since we're doing a unified system based on user schema:
    if (user.password !== password) {
      await logActivity(user.id, "LOGIN_FAILED", { role: userRole }, "ERROR");
      return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
    }

    // Role check logic
    if (userRole === "ADMIN" && user.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied. Admin portal requires administrative privileges." }, { status: 403 });
    }

    if (userRole === "FACULTY" && user.role !== "FACULTY" && user.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied. Faculty privileges required." }, { status: 403 });
    }

    if (!user.isActive) {
      return NextResponse.json({ error: "Your account has been suspended." }, { status: 403 });
    }

    await setSession(user.id, user.role);
    await logActivity(user.id, "LOGIN", { os: "windows" }, "INFO");
    
    let targetRedirect = "/dashboard";
    if (user.role === "FACULTY") targetRedirect = "/faculty";
    if (user.role === "ADMIN") targetRedirect = "/admin";

    return NextResponse.json({ 
      success: true, 
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
        email: user.email,
        department: user.department
      }, 
      redirect: targetRedirect 
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error. Please try again." }, { status: 500 });
  }
}

// Activity logging helper
async function logActivity(userId: string, action: string, details: any = null, severity = "INFO") {
  try {
    await db.activityLog.create({
      data: {
        userId,
        action,
        details: JSON.stringify(details),
        severity
      }
    });
  } catch (e) {
    console.error("Failed to log activity:", e);
  }
}
