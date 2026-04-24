import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function seed() {
  console.log("🌱 Seeding database...\n");

  // We now use UPSERT logic to avoid wiping your registered account data.
  // This ensures sample data exists without deleting your own work.
  console.log("Ensuring essential sample data exists (using upsert)...");

  // ─── Create Faculty & Admin ───
  console.log("Creating Faculty & Admin...");
  const faculty = await Promise.all([
    db.faculty.upsert({
      where: { email: "admin@vimtech.edu" },
      update: {},
      create: {
        name: "Deekshith Reddy",
        email: "admin@vimtech.edu",
        password: "Admin@123",
        department: "BCA",
        specialization: "Principal / Administrator",
        role: "admin",
      }
    }),
    db.faculty.upsert({
      where: { email: "faculty@vimtech.edu" },
      update: {},
      create: {
        name: "Prof. Suresh M.",
        email: "faculty@vimtech.edu",
        password: "Faculty@123",
        department: "BCA",                                                 
        specialization: "Cloud Computing",
        role: "reviewer",
      }
    }),
  ]);
  console.log(`✓ Created Admin and Faculty\n`);

  // ─── Create Students ───
  console.log("Creating students...");
  const students = await Promise.all([
    db.student.upsert({
      where: { email: "arjun.sharma@vimtech.edu" },
      update: {},
      create: {
        name: "Arjun Sharma",
        email: "arjun.sharma@vimtech.edu",
        usn: "U11SC24S0012",
        department: "BCA",
        year: "2nd Year",
        semester: "3rd Semester",
        batch: "2024-2027",
        institution: "Vimtech",
        phone: "+91 9876543210",
        bio: "Passionate full-stack developer interested in AI and cloud computing. Building projects that make a difference.",
        skills: '["React", "Node.js", "Python", "MongoDB", "AWS"]',
        profileCompleted: 85,
      },
    }),
    db.student.upsert({
      where: { email: "priya.nair@vimtech.edu" },
      update: {},
      create: {
        name: "Priya Nair",
        email: "priya.nair@vimtech.edu",
        usn: "U11SC24S0003",
        department: "BCA",
        year: "2nd Year",
        semester: "3rd Semester",
        batch: "2024-2027",
        institution: "Vimtech",
        bio: "Data science enthusiast with a love for visualization and storytelling with data.",
        skills: '["Python", "TensorFlow", "Pandas", "Tableau", "SQL"]',
        profileCompleted: 90,
      },
    }),
    db.student.upsert({
      where: { email: "rahul.verma@vimtech.edu" },
      update: {},
      create: {
        name: "Rahul Verma",
        email: "rahul.verma@vimtech.edu",
        usn: "U11SC24S0018",
        department: "BCA",
        year: "2nd Year",
        semester: "3rd Semester",
        batch: "2024-2027",
        institution: "Vimtech",
        bio: "Mobile app developer focusing on Flutter and React Native.",
        skills: '["Flutter", "Dart", "Firebase", "React Native"]',
        profileCompleted: 75,
      },
    }),
    db.student.upsert({
      where: { email: "sneha.patel@vimtech.edu" },
      update: {},
      create: {
        name: "Sneha Patel",
        email: "sneha.patel@vimtech.edu",
        usn: "U11SC24S0007",
        department: "BCA",
        year: "2nd Year",
        semester: "3rd Semester",
        batch: "2024-2027",
        institution: "Vimtech",
        bio: "UI/UX designer turned developer. Creating beautiful and functional web experiences.",
        skills: '["Figma", "HTML/CSS", "JavaScript", "Tailwind", "Vue.js"]',
        profileCompleted: 70,
      },
    }),
    db.student.upsert({
      where: { email: "vikram.singh@vimtech.edu" },
      update: {},
      create: {
        name: "Vikram Singh",
        email: "vikram.singh@vimtech.edu",
        usn: "U11SC24S0022",
        department: "BCA",
        year: "2nd Year",
        semester: "3rd Semester",
        batch: "2024-2027",
        institution: "Vimtech",
        bio: "Cybersecurity researcher and ethical hacker. CTF player and bug bounty hunter.",
        skills: '["Python", "Kali Linux", "Wireshark", "Bash", "Networking"]',
        profileCompleted: 60,
      },
    }),
    db.student.upsert({
      where: { email: "ananya.reddy@vimtech.edu" },
      update: {},
      create: {
        name: "Ananya Reddy",
        email: "ananya.reddy@vimtech.edu",
        usn: "U11SC24S0005",
        department: "BCA",
        year: "2nd Year",
        semester: "3rd Semester",
        batch: "2024-2027",
        institution: "Vimtech",
        bio: "Machine learning enthusiast exploring NLP and computer vision applications.",
        skills: '["Python", "PyTorch", "OpenCV", "Scikit-learn", "Java"]',
        profileCompleted: 80,
      },
    }),
    db.student.upsert({
      where: { email: "karthik.iyer@vimtech.edu" },
      update: {},
      create: {
        name: "Karthik Iyer",
        email: "karthik.iyer@vimtech.edu",
        usn: "U11SC24S0014",
        department: "BCA",
        year: "2nd Year",
        semester: "3rd Semester",
        batch: "2024-2027",
        institution: "Vimtech",
        bio: "Backend developer passionate about distributed systems and microservices.",
        skills: '["Java", "Spring Boot", "Docker", "Kubernetes", "PostgreSQL"]',
        profileCompleted: 65,
      },
    }),
    db.student.upsert({
      where: { email: "meera.joshi@vimtech.edu" },
      update: {},
      create: {
        name: "Meera Joshi",
        email: "meera.joshi@vimtech.edu",
        usn: "U11SC24S0009",
        department: "BCA",
        year: "2nd Year",
        semester: "3rd Semester",
        batch: "2024-2027",
        institution: "Vimtech",
        bio: "Cloud computing enthusiast. AWS certified and building serverless applications.",
        skills: '["AWS", "Azure", "Python", "Node.js", "Serverless"]',
        profileCompleted: 55,
      },
    }),
  ]);
  console.log(`✓ Created ${students.length} students\n`);

  // ─── Create Projects ───
  console.log("Creating projects...");
  const projectData = [
    {
      title: "Smart Campus Navigation System",
      description: "An indoor navigation system using BLE beacons and augmented reality to help students and visitors navigate the college campus efficiently.",
      techStack: '["React Native", "Node.js", "MongoDB", "BLE", "AR.js"]',
      tags: '["IoT", "Mobile App"]',
      status: "approved",
      views: 245,
      githubUrl: "https://github.com/arjun/smart-nav",
      liveUrl: "https://smart-nav.vercel.app",
      studentId: students[0].id,
    },
    {
      title: "Student Attendance Tracker with Face Recognition",
      description: "Automated attendance system using computer vision to recognize students and mark attendance in real-time.",
      techStack: '["Python", "OpenCV", "Flask", "React", "MySQL"]',
      tags: '["AI/ML", "Computer Vision"]',
      status: "approved",
      views: 312,
      githubUrl: "https://github.com/priya/face-attendance",
      liveUrl: "",
      studentId: students[1].id,
    },
    {
      title: "E-Learning Platform with Adaptive Learning",
      description: "An AI-powered e-learning platform that adapts content difficulty based on student performance and learning patterns.",
      techStack: '["Next.js", "Python", "TensorFlow", "PostgreSQL", "Redis"]',
      tags: '["AI/ML", "Web Application"]',
      status: "under_review",
      views: 189,
      githubUrl: "https://github.com/rahul/e-learn",
      liveUrl: "https://e-learn.vercel.app",
      studentId: students[2].id,
    },
    {
      title: "Budget Tracker with ML Predictions",
      description: "A personal finance application that uses machine learning to predict spending patterns and suggest budget optimizations.",
      techStack: '["React", "Django", "SQLite", "Scikit-learn", "Chart.js"]',
      tags: '["Data Science", "Web Application"]',
      status: "approved",
      views: 156,
      githubUrl: "https://github.com/sneha/budget-ml",
      liveUrl: "https://budget-ml.vercel.app",
      studentId: students[3].id,
    },
    {
      title: "Cyber Threat Intelligence Dashboard",
      description: "Real-time cyber threat monitoring dashboard that aggregates threat feeds and provides actionable intelligence.",
      techStack: '["Python", "Flask", "D3.js", "Elasticsearch", "Docker"]',
      tags: '["Cybersecurity", "Dashboard"]',
      status: "submitted",
      views: 98,
      githubUrl: "https://github.com/vikram/threat-dash",
      liveUrl: "",
      studentId: students[4].id,
    },
    {
      title: "Plant Disease Detection using CNN",
      description: "Mobile application that uses convolutional neural networks to detect plant diseases from leaf images.",
      techStack: '["Python", "PyTorch", "Flutter", "FastAPI", "TensorFlow Lite"]',
      tags: '["AI/ML", "Mobile App"]',
      status: "approved",
      views: 278,
      githubUrl: "https://github.com/ananya/plant-detect",
      liveUrl: "",
      studentId: students[5].id,
    },
    {
      title: "Microservices Task Manager",
      description: "A scalable task management application built with microservices architecture, featuring real-time collaboration.",
      techStack: '["Java", "Spring Boot", "Docker", "RabbitMQ", "React"]',
      tags: '["Cloud Computing", "Web Application"]',
      status: "pending",
      views: 67,
      githubUrl: "",
      liveUrl: "",
      studentId: students[6].id,
    },
    {
      title: "Serverless Event Management System",
      description: "An event management platform built entirely on serverless architecture for college events and workshops.",
      techStack: '["AWS Lambda", "DynamoDB", "React", "API Gateway", "S3"]',
      tags: '["Cloud Computing", "Web Application"]',
      status: "draft",
      views: 23,
      githubUrl: "",
      liveUrl: "",
      studentId: students[7].id,
    },
  ];

  const projects = await Promise.all(
    projectData.map((p) => db.project.create({ data: p }))
  );
  console.log(`✓ Created ${projects.length} projects\n`);

  // ─── Create Teams ───
  console.log("Creating teams...");
  const team1 = await db.team.create({
    data: {
      name: "CodeCrafters",
      description: "A team focused on building innovative web applications and open-source tools.",
      leaderId: students[0].id,
    },
  });

  await db.teamMember.createMany({
    data: [
      { teamId: team1.id, studentId: students[0].id, role: "leader" },
      { teamId: team1.id, studentId: students[2].id, role: "member" },
      { teamId: team1.id, studentId: students[3].id, role: "member" },
    ],
  });

  // Link projects to team
  await db.project.update({
    where: { id: projects[0].id },
    data: { teamId: team1.id },
  });

  const team2 = await db.team.create({
    data: {
      name: "DataDynamos",
      description: "Data science and machine learning enthusiasts building AI-powered solutions.",
      leaderId: students[1].id,
    },
  });

  await db.teamMember.createMany({
    data: [
      { teamId: team2.id, studentId: students[1].id, role: "leader" },
      { teamId: team2.id, studentId: students[5].id, role: "member" },
    ],
  });

  await db.project.update({
    where: { id: projects[1].id },
    data: { teamId: team2.id },
  });

  console.log(`✓ Created 2 teams\n`);

  // ─── Create Likes ───
  console.log("Creating likes...");
  const likeData = [
    { projectId: projects[0].id, studentId: students[1].id },
    { projectId: projects[0].id, studentId: students[2].id },
    { projectId: projects[0].id, studentId: students[3].id },
    { projectId: projects[0].id, studentId: students[4].id },
    { projectId: projects[0].id, studentId: students[5].id },
    { projectId: projects[1].id, studentId: students[0].id },
    { projectId: projects[1].id, studentId: students[2].id },
    { projectId: projects[1].id, studentId: students[4].id },
    { projectId: projects[1].id, studentId: students[5].id },
    { projectId: projects[1].id, studentId: students[6].id },
    { projectId: projects[1].id, studentId: students[7].id },
    { projectId: projects[2].id, studentId: students[0].id },
    { projectId: projects[2].id, studentId: students[1].id },
    { projectId: projects[2].id, studentId: students[5].id },
    { projectId: projects[3].id, studentId: students[0].id },
    { projectId: projects[3].id, studentId: students[1].id },
    { projectId: projects[3].id, studentId: students[2].id },
    { projectId: projects[3].id, studentId: students[6].id },
    { projectId: projects[5].id, studentId: students[0].id },
    { projectId: projects[5].id, studentId: students[1].id },
    { projectId: projects[5].id, studentId: students[3].id },
    { projectId: projects[5].id, studentId: students[4].id },
    { projectId: projects[5].id, studentId: students[6].id },
    { projectId: projects[4].id, studentId: students[0].id },
    { projectId: projects[4].id, studentId: students[1].id },
  ];
  await db.like.createMany({ data: likeData });
  console.log(`✓ Created ${likeData.length} likes\n`);

  // ─── Create Bookmarks ───
  console.log("Creating bookmarks...");
  const bookmarkData = [
    { projectId: projects[0].id, studentId: students[1].id },
    { projectId: projects[1].id, studentId: students[0].id },
    { projectId: projects[1].id, studentId: students[3].id },
    { projectId: projects[5].id, studentId: students[0].id },
    { projectId: projects[5].id, studentId: students[2].id },
    { projectId: projects[3].id, studentId: students[5].id },
  ];
  await db.bookmark.createMany({ data: bookmarkData });
  console.log(`✓ Created ${bookmarkData.length} bookmarks\n`);

  // ─── Create Submissions ───
  console.log("Creating submissions...");
  const submissions = [
    { projectId: projects[0].id, status: "approved", facultyFeedback: "Excellent work on the AR integration. The BLE beacon positioning is accurate and the UI is intuitive.", submittedAt: new Date("2025-01-15"), reviewedAt: new Date("2025-01-22") },
    { projectId: projects[1].id, status: "approved", facultyFeedback: "Great use of computer vision. The recognition accuracy is impressive. Consider adding liveness detection.", submittedAt: new Date("2025-01-10"), reviewedAt: new Date("2025-01-18") },
    { projectId: projects[2].id, status: "under_review", facultyFeedback: "", submittedAt: new Date("2025-02-01") },
    { projectId: projects[3].id, status: "approved", facultyFeedback: "The ML predictions are reasonably accurate. Good data visualization with Chart.js.", submittedAt: new Date("2025-01-20"), reviewedAt: new Date("2025-01-28") },
    { projectId: projects[4].id, status: "submitted", facultyFeedback: "", submittedAt: new Date("2025-02-10") },
    { projectId: projects[5].id, status: "approved", facultyFeedback: "Outstanding CNN model! The plant disease detection accuracy exceeds expectations. Well documented.", submittedAt: new Date("2025-01-08"), reviewedAt: new Date("2025-01-15") },
    { projectId: projects[6].id, status: "pending", facultyFeedback: "Please add proper API documentation and deployment instructions before final submission.", submittedAt: new Date("2025-02-15"), reviewedAt: new Date("2025-02-18") },
    { projectId: projects[7].id, status: "draft", facultyFeedback: "", submittedAt: null },
  ];
  await db.submission.createMany({ data: submissions });
  console.log(`✓ Created ${submissions.length} submissions\n`);

  // ─── Create Comments / Faculty Feedback ───
  console.log("Creating comments and faculty feedback...");
  const comments = [
    {
      projectId: projects[0].id,
      studentId: students[0].id,
      authorName: "Dr. Ramesh Kumar",
      content: "Excellent project, Arjun! The AR navigation experience is seamless. I especially liked the beacon calibration algorithm. A few suggestions:\n\n1. Consider adding multi-floor navigation support\n2. The offline caching could be improved\n3. Great documentation overall\n\nThis has real commercial potential. Keep up the good work!",
      rating: 5,
      isFaculty: true,
    },
    {
      projectId: projects[1].id,
      studentId: students[1].id,
      authorName: "Dr. Lakshmi Devi",
      content: "Impressive face recognition accuracy, Priya. The system handles varying lighting conditions well. Some recommendations:\n\n- Add anti-spoofing measures\n- Consider edge deployment for faster inference\n- The admin dashboard could use some polish\n\nOverall, a solid implementation worthy of a research paper.",
      rating: 4,
      isFaculty: true,
    },
    {
      projectId: projects[2].id,
      studentId: students[2].id,
      authorName: "Prof. Suresh Babu",
      content: "The adaptive learning concept is innovative, Rahul. The TensorFlow model needs more training data for better accuracy. Also, the UI could be more student-friendly. I'd like to see a demo during the next review session.",
      rating: 3,
      isFaculty: true,
    },
    {
      projectId: projects[5].id,
      studentId: students[5].id,
      authorName: "Dr. Ramesh Kumar",
      content: "Ananya, this is one of the best projects I've seen from BCA students! The model architecture is well-designed and the mobile deployment is seamless. The accuracy on the test dataset is commendable.\n\nI'd recommend:\n1. Adding more disease categories\n2. Implementing a confidence threshold\n3. Creating a web dashboard for researchers\n\nThis could be published in a conference!",
      rating: 5,
      isFaculty: true,
    },
    {
      projectId: projects[3].id,
      studentId: students[3].id,
      authorName: "Dr. Lakshmi Devi",
      content: "Good integration of ML predictions with a clean budget tracking interface, Sneha. The spending pattern analysis is useful. However, I'd like to see more sophisticated prediction models and better data visualization options.",
      rating: 3,
      isFaculty: true,
    },
    {
      projectId: projects[4].id,
      studentId: students[4].id,
      authorName: "Prof. Suresh Babu",
      content: "Vikram, the threat intelligence dashboard looks professional. The real-time feed aggregation is a strong point. Make sure to implement proper access controls and add more threat intelligence sources for a comprehensive view.",
      rating: 4,
      isFaculty: true,
    },
    // Student comments (non-faculty)
    {
      projectId: projects[0].id,
      studentId: students[1].id,
      authorName: "Priya Nair",
      content: "This is amazing Arjun! The AR features are so cool. Would love to collaborate on integrating this with our attendance system.",
      isFaculty: false,
    },
    {
      projectId: projects[5].id,
      studentId: students[0].id,
      authorName: "Arjun Sharma",
      content: "Great work Ananya! The plant detection is super accurate. We should integrate this into our campus green initiative project.",
      isFaculty: false,
    },
  ];
  await db.comment.createMany({ data: comments });
  console.log(`✓ Created ${comments.length} comments/feedback\n`);

  // ─── Create Notifications ───
  console.log("Creating notifications...");
  const notifications = [
    // Unread (4)
    { studentId: students[0].id, title: "Project Approved", message: "Your project 'Smart Campus Navigation System' has been approved by the faculty.", type: "success", isRead: false },
    { studentId: students[0].id, title: "New Feedback", message: "Dr. Ramesh Kumar left feedback on your project.", type: "info", isRead: false },
    { studentId: students[0].id, title: "Deadline Reminder", message: "Project submission deadline for Mid-Semester Review is in 3 days.", type: "warning", isRead: false },
    { studentId: students[0].id, title: "Team Invitation", message: "Priya Nair invited you to join team DataDynamos.", type: "info", isRead: false },
    // Read (4)
    { studentId: students[0].id, title: "Welcome to ProjectHub", message: "Welcome! Start building your academic portfolio by creating your first project.", type: "info", isRead: true },
    { studentId: students[0].id, title: "Profile Complete", message: "Your profile is 85% complete. Add your phone number to reach 100%.", type: "info", isRead: true },
    { studentId: students[0].id, title: "Hackathon Alert", message: "Registration for CodeFest 2025 is now open. Register before March 15th!", type: "announcement", isRead: true },
    { studentId: students[0].id, title: "New Comment", message: "Priya Nair commented on your project 'Smart Campus Navigation System'.", type: "info", isRead: true },
  ];
  await db.notification.createMany({ data: notifications });
  console.log(`✓ Created ${notifications.length} notifications\n`);

  // ─── Create Announcements ───
  console.log("Creating announcements...");
  const announcements = [
    {
      title: "Mid-Semester Project Review Schedule",
      message: "The mid-semester project review has been scheduled for April 18-20, 2025. All teams must prepare a 10-minute presentation including:\n\n• Project overview and objectives\n• Technology stack and architecture\n• Demo of key features\n• Challenges faced and solutions\n• Future roadmap\n\nPlease book your time slot through the department office.",
      priority: "important",
      authorName: "Dr. Ramesh Kumar",
    },
    {
      title: "CodeFest 2025 - Annual Hackathon",
      message: "Exciting news! CodeFest 2025, our annual hackathon, is scheduled for April 25-26. This year's theme is \"AI for Social Good.\" Teams of 3-4 members can register. Prizes worth ₹50,000 to be won!\n\nRegistration deadline: April 15, 2025.",
      priority: "normal",
      authorName: "Prof. Suresh Babu",
    },
    {
      title: "URGENT: Last Date for Project Submission Extended",
      message: "Due to multiple requests, the final project submission deadline has been extended to April 30, 2025 (11:59 PM). No further extensions will be granted. Ensure your projects are complete with documentation and demo video.",
      priority: "urgent",
      authorName: "Dr. Lakshmi Devi",
    },
    {
      title: "Workshop on Cloud Computing",
      message: "A hands-on workshop on AWS Cloud Computing will be conducted on April 30 from 10 AM to 4 PM in Lab 301. Topics include EC2, S3, Lambda, and DynamoDB. Bring your laptops. Limited to 30 participants — register on first-come basis.",
      priority: "normal",
      authorName: "Prof. Anand Sharma",
    },
    {
      title: "Semester End Exam Schedule Released",
      message: "The semester-end examination schedule has been released. Exams begin from May 1, 2025. Please check the notice board or college portal for detailed timetable. Students are advised to complete all project submissions before the exam period.",
      priority: "important",
      authorName: "Office of the Principal",
    },
    {
      title: "Industry Visit to Infosys",
      message: "An industry visit to Infosys Technologies has been arranged for April 12, 2025. Bus departure at 8:30 AM from college gate. Carry your college ID cards. Lunch will be provided. Permission letters must be submitted by April 8.",
      priority: "normal",
      authorName: "Prof. Meera Krishnan",
    },
  ];
  await db.announcement.createMany({ data: announcements });
  console.log(`✓ Created ${announcements.length} announcements\n`);

  console.log("═══════════════════════════════════════");
  console.log("  ✅ Database seeded successfully!");
  console.log("═══════════════════════════════════════");
  console.log(`  Students:      ${students.length}`);
  console.log(`  Projects:      ${projects.length}`);
  console.log(`  Teams:         2`);
  console.log(`  Likes:         ${likeData.length}`);
  console.log(`  Bookmarks:     ${bookmarkData.length}`);
  console.log(`  Submissions:   ${submissions.length}`);
  console.log(`  Comments:      ${comments.length}`);
  console.log(`  Notifications: ${notifications.length}`);
  console.log(`  Announcements: ${announcements.length}`);
  console.log("═══════════════════════════════════════\n");
}

seed()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
