import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()

async function main() {
  try {
    // We now use UPSERT logic to avoid wiping your registered account data.
    // This ensures sample data exists without deleting your own work.
    console.log("Ensuring essential sample data exists (using upsert)...");

    console.log("Database wiped. Seeding students...");

    // 2. Create Students
    const students = [
      { name: "Arjun Sharma", email: "arjun@vtu.edu.in", usn: "1VT22CS001", department: "CSE", batch: "BE 2022–26" },
      { name: "Priya Nair", email: "priya@vtu.edu.in", usn: "1VT22EC002", department: "ECE", batch: "BE 2022–26" },
      { name: "Kiran Reddy", email: "kiran@vtu.edu.in", usn: "1VT24BC003", department: "EEE", batch: "BCA 2024–27" },
      { name: "Ananya Pillai", email: "ananya@vtu.edu.in", usn: "1VT23MC004", department: "CSE", batch: "MCA 2023–25" },
      { name: "Raj Kumar", email: "raj@vtu.edu.in", usn: "1VT22CS005", department: "CSE", batch: "BE 2022–26" },
      { name: "Meena Suresh", email: "meena@vtu.edu.in", usn: "1VT23BC006", department: "EEE", batch: "BCA 2023–26" },
    ];

    const studentRecords = [];
    for (const s of students) {
      const rec = await db.student.upsert({
        where: { email: s.email },
        update: {},
        create: s
      });
      studentRecords.push(rec);
    }

    console.log("Seeding projects...");

    // 3. Create Projects
    const projects = [
      {
        title: "AI-Powered Medical Diagnosis",
        studentId: studentRecords[0].id, // Arjun
        description: "CNN-based pneumonia detection from chest X-rays achieving 94% accuracy using transfer learning on VGG-16.",
        techStack: JSON.stringify(["Python", "TensorFlow", "CNN", "Flask"]),
        status: "Pending",
        githubUrl: "https://github.com/arjun/ai-diagnosis",
        liveUrl: "https://ai-diagnosis.vercel.app"
      },
      {
        title: "Blockchain Voting Platform",
        studentId: studentRecords[1].id, // Priya
        description: "Tamper-proof decentralized election system using Ethereum smart contracts with full audit trail.",
        techStack: JSON.stringify(["Solidity", "Ethereum", "React", "MetaMask"]),
        status: "Approved",
        githubUrl: "https://github.com/priya/blockchain-vote",
        liveUrl: "https://blockvote.eth.app"
      },
      {
        title: "IoT Smart Irrigation System",
        studentId: studentRecords[2].id, // Kiran
        description: "ML-driven irrigation controller achieving 43% water reduction via soil sensors and weather API integration.",
        techStack: JSON.stringify(["Raspberry Pi", "Python", "MQTT", "ML"]),
        status: "Changes",
        githubUrl: "https://github.com/kiran/iot-farm",
        liveUrl: ""
      },
      {
        title: "AR Campus Navigation",
        studentId: studentRecords[3].id, // Ananya
        description: "Augmented reality indoor navigation with spatial anchors covering 15 campus buildings.",
        techStack: JSON.stringify(["Unity", "ARCore", "C#", "Firebase"]),
        status: "Submitted",
        githubUrl: "https://github.com/ananya/ar-nav",
        liveUrl: ""
      },
      {
        title: "NLP Helpdesk Chatbot",
        studentId: studentRecords[4].id, // Raj
        description: "Intent-based chatbot answering student FAQs and scheduling queries with 87% intent accuracy.",
        techStack: JSON.stringify(["Python", "NLTK", "Flask", "Redis"]),
        status: "Pending",
        githubUrl: "",
        liveUrl: ""
      },
      {
        title: "Smart Energy Monitor",
        studentId: studentRecords[5].id, // Meena
        description: "Real-time household energy tracker with ML usage predictions and mobile dashboard.",
        techStack: JSON.stringify(["Arduino", "ESP32", "Python", "MQTT"]),
        status: "Approved",
        githubUrl: "",
        liveUrl: ""
      }
    ];

    const projectRecords = [];
    for (const p of projects) {
      const rec = await db.project.create({ data: p });
      projectRecords.push(rec);
    }

    console.log("Seeding submissions...");

    // 4. Create Submissions
    for (const p of projectRecords) {
      await db.submission.create({
        data: {
          projectId: p.id,
          status: p.status,
          submittedAt: new Date(Date.now() - Math.random() * 1000000000), // random past date
        }
      });
    }

    console.log("Seeding complete!");
  } catch (err) {
    console.error("FATAL ERROR:", err);
  } finally {
    await db.$disconnect();
  }
}

main();
