import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const techStacks = [
  ["React", "Node.js", "MongoDB"],
  ["Next.js", "TypeScript", "Tailwind CSS"],
  ["Python", "Flask", "TensorFlow"],
  ["Java", "Spring Boot", "MySQL"],
  ["React Native", "Firebase"],
  ["Vue.js", "Express", "PostgreSQL"],
  ["MERN", "Socket.io", "Redis"],
  ["HTML", "CSS", "JavaScript"],
  ["PHP", "Laravel", "MySQL"],
  ["Flutter", "Dart", "Firebase"],
  ["Python", "Django", "PostgreSQL"],
  ["React", "Express", "MongoDB", "Tailwind"],
  ["Next.js", "Prisma", "tRPC"],
  ["Swift", "UIKit", "CoreData"],
  ["Kotlin", "Android SDK", "Room"],
];

const tags = [
  "AI", "Web", "ML", "Mobile", "Backend", "Frontend",
  "Database", "Cloud", "IoT", "Blockchain", "DevOps",
  "Full Stack", "API", "UI/UX", "Game Dev",
];

const statuses = ["draft", "submitted", "under_review", "approved", "rejected"];
const descriptions = [
  "A comprehensive web application that streamlines academic project management for students and faculty.",
  "An AI-powered chatbot that helps students with career guidance and interview preparation using NLP.",
  "A real-time collaborative code editor with video calling and screen sharing for remote team projects.",
  "An e-commerce platform with recommendation engine, payment integration, and admin dashboard.",
  "A fitness tracking app with personalized workout plans, nutrition tracking, and social features.",
  "A blockchain-based certificate verification system for academic institutions.",
  "An IoT-based smart classroom monitoring system with temperature, attendance, and air quality tracking.",
  "A social media analytics dashboard with sentiment analysis, trend detection, and competitor tracking.",
  "A hospital management system with patient records, appointment scheduling, and billing.",
  "A food delivery platform with real-time tracking, restaurant management, and rating system.",
  "An inventory management system with barcode scanning, low-stock alerts, and reporting.",
  "A learning management system with video courses, quizzes, progress tracking, and certificates.",
  "A weather forecast application with location-based alerts, historical data, and beautiful visualizations.",
  "A task management app with Kanban boards, calendar integration, and team collaboration features.",
  "A portfolio website builder with customizable templates, analytics, and SEO optimization.",
];

async function seed() {
  console.log("🌱 Seeding database...\n");

  // Clean existing data
  await db.like.deleteMany();
  await db.bookmark.deleteMany();
  await db.comment.deleteMany();
  await db.notification.deleteMany();
  await db.submission.deleteMany();
  await db.teamMember.deleteMany();
  await db.project.deleteMany();
  await db.team.deleteMany();
  await db.student.deleteMany();

  // Create demo students (BCA Batch 2024-2027)
  const students = [
    { name: "Aarav Sharma", usn: "1CR24BCA001", email: "aarav@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["React", "Node.js", "MongoDB", "Tailwind CSS"]) },
    { name: "Priya Patel", usn: "1CR24BCA002", email: "priya@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["Python", "Flask", "TensorFlow", "React"]) },
    { name: "Rohit Kumar", usn: "1CR24BCA003", email: "rohit@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["Java", "Spring Boot", "MySQL", "Docker"]) },
    { name: "Ananya Reddy", usn: "1CR24BCA004", email: "ananya@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["Next.js", "TypeScript", "Prisma", "PostgreSQL"]) },
    { name: "Vikram Singh", usn: "1CR24BCA005", email: "vikram@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["Flutter", "Dart", "Firebase", "REST APIs"]) },
    { name: "Sneha Gupta", usn: "1CR24BCA006", email: "sneha@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["Vue.js", "Express", "MongoDB", "Redis"]) },
    { name: "Arjun Nair", usn: "1CR24BCA007", email: "arjun@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["MERN", "Socket.io", "AWS", "Docker"]) },
    { name: "Divya Iyer", usn: "1CR24BCA008", email: "divya@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["PHP", "Laravel", "MySQL", "jQuery"]) },
    { name: "Karthik Menon", usn: "1CR24BCA009", email: "karthik@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["React Native", "Firebase", "TypeScript"]) },
    { name: "Meera Joshi", usn: "1CR24BCA010", email: "meera@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["Python", "Django", "PostgreSQL", "Docker"]) },
    { name: "Rahul Deshmukh", usn: "1CR24BCA011", email: "rahul@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["Swift", "UIKit", "CoreData", "Firebase"]) },
    { name: "Ishita Kapoor", usn: "1CR24BCA012", email: "ishita@vimtech.edu", department: "BCA", year: "2nd Year", skills: JSON.stringify(["Kotlin", "Android SDK", "Room", "Retrofit"]) },
  ];

  const createdStudents = [];
  for (const s of students) {
    const student = await db.student.create({
      data: {
        ...s,
        profileCompleted: 75 + Math.floor(Math.random() * 25),
        bio: `BCA student at Vimtech, passionate about building innovative applications. Currently in ${s.year}.`,
        institution: "Vimtech",
        batch: "2024-2027",
        semester: "3rd Semester",
        avatar: s.name.split(" ").map(n => n[0]).join(""),
      },
    });
    createdStudents.push(student);
    console.log(`  ✓ Created student: ${s.name} (${s.usn})`);
  }

  // Create projects (each student has 1-3 projects)
  let projectCount = 0;
  for (let i = 0; i < createdStudents.length; i++) {
    const numProjects = 1 + Math.floor(Math.random() * 3);
    for (let j = 0; j < numProjects; j++) {
      const tech = techStacks[Math.floor(Math.random() * techStacks.length)];
      const projectTags = [];
      const numTags = 2 + Math.floor(Math.random() * 3);
      const shuffled = [...tags].sort(() => Math.random() - 0.5);
      for (let t = 0; t < numTags; t++) projectTags.push(shuffled[t]);

      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const views = Math.floor(Math.random() * 200);
      const descIdx = Math.floor(Math.random() * descriptions.length);

      await db.project.create({
        data: {
          title: `${["Smart", "AI-Powered", "Real-Time", "Cloud-Based", "Next-Gen", "Auto"][Math.floor(Math.random() * 6)]} ${["Academic", "Student", "Campus", "Learning", "Project", "College"][Math.floor(Math.random() * 6)]} ${["Manager", "Tracker", "Hub", "Portal", "Platform", "System"][Math.floor(Math.random() * 6)]}`,
          description: descriptions[descIdx],
          techStack: JSON.stringify(tech),
          liveUrl: `https://project${projectCount + 1}.vercel.app`,
          githubUrl: `https://github.com/${students[i].name.split(" ")[0].toLowerCase()}/project-${projectCount + 1}`,
          tags: JSON.stringify(projectTags),
          status,
          views,
          studentId: createdStudents[i].id,
        },
      });
      projectCount++;
    }
  }
  console.log(`\n  ✓ Created ${projectCount} projects\n`);

  // Create likes (random)
  const allProjects = await db.project.findMany();
  let likeCount = 0;
  for (let i = 1; i < createdStudents.length; i++) {
    const shuffledProjects = [...allProjects].sort(() => Math.random() - 0.5);
    const numLikes = Math.floor(Math.random() * Math.min(8, allProjects.length));
    for (let j = 0; j < numLikes; j++) {
      if (shuffledProjects[j].studentId !== createdStudents[i].id) {
        try {
          await db.like.create({
            data: {
              projectId: shuffledProjects[j].id,
              studentId: createdStudents[i].id,
            },
          });
          likeCount++;
        } catch { /* unique constraint */ }
      }
    }
  }
  console.log(`  ✓ Created ${likeCount} likes\n`);

  // Create bookmarks (random)
  let bookmarkCount = 0;
  for (let i = 1; i < createdStudents.length; i++) {
    const shuffledProjects = [...allProjects].sort(() => Math.random() - 0.5);
    const numBookmarks = Math.floor(Math.random() * Math.min(5, allProjects.length));
    for (let j = 0; j < numBookmarks; j++) {
      if (shuffledProjects[j].studentId !== createdStudents[i].id) {
        try {
          await db.bookmark.create({
            data: {
              projectId: shuffledProjects[j].id,
              studentId: createdStudents[i].id,
            },
          });
          bookmarkCount++;
        } catch { /* unique constraint */ }
      }
    }
  }
  console.log(`  ✓ Created ${bookmarkCount} bookmarks\n`);

  // Create submissions for some projects
  const submittedProjects = allProjects.filter(
    (p) => ["submitted", "under_review", "approved", "rejected"].includes(p.status)
  );
  for (const p of submittedProjects) {
    await db.submission.create({
      data: {
        projectId: p.id,
        status: p.status,
        facultyFeedback:
          p.status === "approved"
            ? "Excellent work! The project demonstrates strong technical skills and creative thinking."
            : p.status === "rejected"
              ? "Please improve the UI and add more features before resubmitting."
              : p.status === "under_review"
                ? "Currently under review by the faculty committee."
                : "",
        submittedAt: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)),
        reviewedAt: p.status === "approved" || p.status === "rejected"
          ? new Date(Date.now() - Math.floor(Math.random() * 3 * 24 * 60 * 60 * 1000))
          : null,
      },
    });
  }
  console.log(`  ✓ Created ${submittedProjects.length} submissions\n`);

  // Create notifications
  const notificationTypes = [
    { title: "Project Approved", message: "Your project 'Smart Campus Hub' has been approved by faculty.", type: "success" },
    { title: "New Team Invite", message: "Priya Patel has invited you to join 'AI Research Team'.", type: "info" },
    { title: "Feedback Received", message: "Dr. Sharma left feedback on your 'E-Commerce Platform' project.", type: "feedback" },
    { title: "Submission Reminder", message: "You have 2 projects due for submission this week.", type: "warning" },
    { title: "Like on Project", message: "Rohit Kumar liked your 'Fitness Tracker App' project.", type: "like" },
    { title: "Project Rejected", message: "Your project 'Chat App' needs improvements. Check faculty feedback.", type: "error" },
    { title: "New Comment", message: "Ananya Reddy commented on your 'Weather App' project.", type: "comment" },
    { title: "Welcome to ProjectHub", message: "Start by creating your first project and exploring batchmates' work!", type: "info" },
  ];

  for (let i = 0; i < createdStudents.length; i++) {
    const numNotifs = 3 + Math.floor(Math.random() * 5);
    const shuffled = [...notificationTypes].sort(() => Math.random() - 0.5);
    for (let j = 0; j < Math.min(numNotifs, shuffled.length); j++) {
      await db.notification.create({
        data: {
          studentId: createdStudents[i].id,
          ...shuffled[j],
          isRead: Math.random() > 0.6,
        },
      });
    }
  }
  console.log(`  ✓ Created notifications for all students\n`);

  // Create a team
  const team = await db.team.create({
    data: {
      name: "AI Research Team",
      description: "Collaborative team working on AI and ML projects for the academic year.",
      leaderId: createdStudents[0].id,
    },
  });

  await db.teamMember.createMany({
    data: [
      { teamId: team.id, studentId: createdStudents[0].id, role: "leader" },
      { teamId: team.id, studentId: createdStudents[1].id, role: "member" },
      { teamId: team.id, studentId: createdStudents[3].id, role: "member" },
    ],
  });

  // Link first project to team
  const firstProject = allProjects[0];
  if (firstProject) {
    await db.project.update({
      where: { id: firstProject.id },
      data: { teamId: team.id },
    });
  }
  console.log(`  ✓ Created team "AI Research Team" with 3 members\n`);

  // Create some comments
  for (let i = 0; i < Math.min(5, allProjects.length); i++) {
    const project = allProjects[i];
    const commenters = createdStudents.filter(s => s.id !== project.studentId);
    const numComments = 1 + Math.floor(Math.random() * 3);
    for (let c = 0; c < Math.min(numComments, commenters.length); c++) {
      await db.comment.create({
        data: {
          projectId: project.id,
          studentId: commenters[c].id,
          authorName: commenters[c].name,
          content: [
            "Great project! The implementation is really clean and well-structured.",
            "Interesting concept. Have you considered adding dark mode support?",
            "The tech stack choice is perfect for this use case. Nice work!",
            "Could you share the API documentation? Would love to understand the backend architecture.",
            "This is exactly what our campus needed. Very practical solution!",
          ][Math.floor(Math.random() * 5)],
        },
      });
    }
  }
  console.log(`  ✓ Created sample comments\n`);

  console.log("✅ Seed complete!\n");
  console.log(`📊 Summary:`);
  console.log(`   Students:  ${createdStudents.length}`);
  console.log(`   Projects:  ${projectCount}`);
  console.log(`   Likes:     ${likeCount}`);
  console.log(`   Bookmarks: ${bookmarkCount}`);
  console.log(`   Submissions: ${submittedProjects.length}`);
  console.log(`   Team:      1 (AI Research Team, 3 members)\n`);
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
