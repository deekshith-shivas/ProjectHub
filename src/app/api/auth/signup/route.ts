import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { setSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { fullName, usn, email, college, department, year, password } = await req.json();

    // Validate required fields
    if (!fullName || !email || !college || !department || !year || !password) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();

    // Check for duplicate email in User table
    const existingEmail = await db.user.findFirst({ where: { email: cleanEmail } });
    if (existingEmail) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    // Create the student in DB
    const student = await db.user.create({
      data: {
        name: fullName.trim(),
        studentId: usn?.toUpperCase().trim() || null,
        email: cleanEmail,
        password: password, // plain-text for demo (as requested, no bcrypt)
        department: department.toUpperCase(),
        year: year,
        college: college.trim(),
        role: "STUDENT"
      }
    });

    // Initialize counts and leaderboard records
    await db.userCounts.create({ data: { userId: student.id } });
    await db.leaderboard.create({ data: { userId: student.id, score: 0 } });

    // Send welcome notification
    await db.notification.create({
      data: {
        userId: student.id,
        title: "🎉 Welcome to ProjectHub!",
        message: `Hello ${student.name}! Your account is set up. Start by submitting your first project.`,
        type: "SUCCESS"
      }
    });

    // Log Activity
    await db.activityLog.create({
      data: {
        userId: student.id,
        action: "SIGNUP",
        severity: "INFO",
        details: JSON.stringify({ department: student.department })
      }
    });

    // Set session cookie
    await setSession(student.id, "STUDENT");

    return NextResponse.json({
      success: true,
      user: {
        id: student.id,
        name: student.name,
        role: student.role
      },
      redirect: "/dashboard"
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Registration failed. Please try again." }, { status: 500 });
  }
}
