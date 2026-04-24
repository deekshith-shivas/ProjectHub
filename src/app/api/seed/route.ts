import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    // We now use UPSERT logic to avoid wiping your registered account data.
    console.log("Ensuring essential sample data exists (using upsert)...");

    // 2. Upsert Students
    const students = [
      { name: "Arjun Sharma",  email: "arjun@projecthub.edu",  usn: "1VT22CS001", password: "Student@123", department: "CSE", batch: "BE 2022–26", year: "2nd Year", semester: "3rd Semester", institution: "Vimtech College" },
      { name: "Priya Nair",    email: "priya@projecthub.edu",  usn: "1VT22EC002", password: "Student@123", department: "ECE", batch: "BE 2022–26", year: "2nd Year", semester: "3rd Semester", institution: "Vimtech College" },
      { name: "Kiran Reddy",   email: "kiran@projecthub.edu",  usn: "1VT24BC003", password: "Student@123", department: "BCA", batch: "BCA 2024–27", year: "1st Year", semester: "1st Semester", institution: "Vimtech College" },
      { name: "Ananya Pillai", email: "ananya@projecthub.edu", usn: "1VT23MC004", password: "Student@123", department: "CSE", batch: "MCA 2023–25", year: "2nd Year", semester: "3rd Semester", institution: "Vimtech College" },
      { name: "Raj Kumar",     email: "raj@projecthub.edu",    usn: "1VT22CS005", password: "Student@123", department: "CSE", batch: "BE 2022–26", year: "2nd Year", semester: "3rd Semester", institution: "Vimtech College" },
      { name: "Meena Suresh",  email: "meena@projecthub.edu",  usn: "1VT23BC006", password: "Student@123", department: "BCA", batch: "BCA 2023–26", year: "2nd Year", semester: "3rd Semester", institution: "Vimtech College" },
    ];

    const studentRecords: any[] = [];
    for (const s of students) {
      const rec = await db.student.upsert({
        where: { email: s.email },
        update: s,
        create: s
      });
      studentRecords.push(rec);
    }

    // 3. Upsert Projects
    const projects = [
      {
        title: "AI-Powered Medical Diagnosis",
        studentId: studentRecords[0].id,
        description: "CNN-based pneumonia detection from chest X-rays achieving 94% accuracy using transfer learning on VGG-16.",
        techStack: JSON.stringify(["Python", "TensorFlow", "CNN", "Flask"]),
        status: "Pending",
        githubUrl: "https://github.com/arjun/ai-diagnosis",
        liveUrl: "https://ai-diagnosis.vercel.app"
      },
      {
        title: "Blockchain Voting Platform",
        studentId: studentRecords[1].id,
        description: "Tamper-proof decentralized election system using Ethereum smart contracts with full audit trail.",
        techStack: JSON.stringify(["Solidity", "Ethereum", "React", "MetaMask"]),
        status: "Approved",
        githubUrl: "https://github.com/priya/blockchain-vote",
        liveUrl: "https://blockvote.eth.app"
      },
      {
        title: "IoT Smart Irrigation System",
        studentId: studentRecords[2].id,
        description: "ML-driven irrigation controller achieving 43% water reduction via soil sensors and weather API integration.",
        techStack: JSON.stringify(["Raspberry Pi", "Python", "MQTT", "ML"]),
        status: "Changes",
        githubUrl: "https://github.com/kiran/iot-farm",
        liveUrl: ""
      },
      {
        title: "AR Campus Navigation",
        studentId: studentRecords[3].id,
        description: "Augmented reality indoor navigation with spatial anchors covering 15 campus buildings.",
        techStack: JSON.stringify(["Unity", "ARCore", "C#", "Firebase"]),
        status: "Submitted",
        githubUrl: "https://github.com/ananya/ar-nav",
        liveUrl: ""
      },
      {
        title: "NLP Helpdesk Chatbot",
        studentId: studentRecords[4].id,
        description: "Intent-based chatbot answering student FAQs and scheduling queries with 87% intent accuracy.",
        techStack: JSON.stringify(["Python", "NLTK", "Flask", "Redis"]),
        status: "Pending",
        githubUrl: "",
        liveUrl: ""
      },
      {
        title: "Smart Energy Monitor",
        studentId: studentRecords[5].id,
        description: "Real-time household energy tracker with ML usage predictions and mobile dashboard.",
        techStack: JSON.stringify(["Arduino", "ESP32", "Python", "MQTT"]),
        status: "Approved",
        githubUrl: "",
        liveUrl: ""
      }
    ];

    const projectRecords: any[] = [];
    for (const p of projects) {
      // Find existing project by title to simulate upsert logic
      const existing = await db.project.findFirst({ where: { title: p.title } });
      if (existing) {
        const rec = await db.project.update({ where: { id: existing.id }, data: p });
        projectRecords.push(rec);
      } else {
        const rec = await db.project.create({ data: p });
        projectRecords.push(rec);
      }
    }

    // 4. Create missing submissions
    for (const p of projectRecords) {
      const existingSub = await db.submission.findFirst({ where: { projectId: p.id } });
      if (!existingSub) {
        await db.submission.create({
          data: {
            projectId: p.id,
            status: p.status,
            submittedAt: new Date(Date.now() - Math.random() * 1000000000),
          }
        });
      }
    }

    return NextResponse.json({ message: "Database seeded successfully via upsert logic!" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error seeding database" }, { status: 500 });
  }
}
