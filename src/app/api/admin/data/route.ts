import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const { role } = await getSession();
    if (role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const q1 = db.student.findMany({ include: { projects: true } });
    const q2 = db.project.findMany({
      include: { 
        student: true, 
        faculty: true,
        submissions: { orderBy: { createdAt: "desc" }, take: 1 } 
      },
      orderBy: { createdAt: "desc" }
    });
    const q3 = db.announcement.findMany({ orderBy: { createdAt: "desc" }, take: 15 });
    const q4 = db.submission.findMany({
      orderBy: { createdAt: "desc" },
      take: 30,
      include: { project: { include: { student: true } } }
    });
    const q5 = db.notification.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
      include: { student: true }
    });
    const q6 = db.faculty.findMany({ 
      orderBy: { createdAt: "desc" },
      include: { 
        facultyProjects: {
          where: { status: { in: ["Assigned to Faculty", "Changes", "Assigned"] } }
        }
      }
    });
    const q7 = db.systemConfig.findMany();
    const q8 = db.automationRule.findMany({ orderBy: { createdAt: "desc" } });
    const q9 = (db as any).broadcastHistory?.findMany({ orderBy: { createdAt: "desc" }, take: 15 }) || [];
    const q10 = (db as any).systemLog?.findMany({ orderBy: { createdAt: "desc" }, take: 50 }) || [];

    const [students, projects, announcements, submissions, notifications, facultyItems, config, rules, broadcasts, logs] = await Promise.all([
      q1, q2, q3, q4, q5, q6, q7, q8, q9, q10
    ]);

    const totalProjects = projects.length;
    const pendingApprovals = (projects as any).filter((p: any) => ["pending", "Pending", "submitted", "Submitted"].includes(p.status)).length;
    const approvedProjects = (projects as any).filter((p: any) => ["approved", "Approved"].includes(p.status)).length;
    const rejectedProjects = (projects as any).filter((p: any) => ["rejected", "Rejected"].includes(p.status)).length;
    const assignedProjects = (projects as any).filter((p: any) => ["Assigned to Faculty", "Changes", "Assigned", "assigned"].includes(p.status)).length;

    // Faculty with calculated load
    const faculty = facultyItems.map((f: any) => ({
      ...f,
      load: f.facultyProjects.length,
      isAvailable: f.facultyProjects.length < 10
    }));

    // Convert config array to map
    const configMap = (config as any).reduce((acc: any, item: any) => {
      acc[item.key] = item.value;
      return acc;
    }, {});

    return NextResponse.json({
      students,
      projects,
      announcements,
      submissions,
      notifications,
      faculty,
      automation: rules,
      broadcasts,
      logs,
      config: configMap,
      stats: { 
        totalProjects, 
        pendingApprovals, 
        approvedProjects, 
        rejectedProjects,
        assignedProjects,
        totalStudents: students.length,
        totalFaculty: faculty.length
      }
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch admin data" }, { status: 500 });
  }
}
