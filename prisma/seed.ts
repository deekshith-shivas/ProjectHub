import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log("Cleaning database...")
  
  // Wipe in reverse order of relations to avoid foreign key constraints
  await prisma.activityLog.deleteMany({})
  await prisma.notification.deleteMany({})
  await prisma.peerReview.deleteMany({})
  await prisma.feedback.deleteMany({})
  await prisma.milestone.deleteMany({})
  await prisma.like.deleteMany({})
  await prisma.bookmark.deleteMany({})
  await prisma.ideaVote.deleteMany({})
  await prisma.comment.deleteMany({})
  await prisma.idea.deleteMany({})
  await prisma.userAchievement.deleteMany({})
  await prisma.achievement.deleteMany({})
  await prisma.leaderboard.deleteMany({})
  await prisma.projectCounts.deleteMany({})
  await prisma.project.deleteMany({})
  await prisma.teamMember.deleteMany({})
  await prisma.team.deleteMany({})
  await prisma.userCounts.deleteMany({})
  await prisma.user.deleteMany({})

  console.log("Database wiped. Seeding new robust dataset...")

  // 1. Create Achievements
  const achievements = [
    { name: 'First Submission', description: 'Submitted your first project', icon: '🚀', conditionType: 'SUBMIT_PROJECT', conditionValue: 1, xpReward: 100, rarity: 'COMMON' },
    { name: 'Top Innovator', description: 'Five approved projects', icon: '💎', conditionType: 'APPROVE_PROJECT', conditionValue: 5, xpReward: 500, rarity: 'RARE' },
    { name: 'Feedback Guru', description: 'Given 5 peer reviews', icon: '🧠', conditionType: 'GIVE_REVIEW', conditionValue: 5, xpReward: 200, rarity: 'UNCOMMON' }
  ];

  for (const ach of achievements) {
    await prisma.achievement.create({ data: ach });
  }

  // 2. Create Users
  console.log("Creating Admin...")
  const admin = await prisma.user.create({
    data: { name: 'Admin', email: 'admin@vimtech.edu', password: 'admin123', role: 'ADMIN', avatar: '' }
  })

  console.log("Creating Faculty...")
  const facultyList = [
    { name: 'Dr. Priya Mehta', email: 'mehta@vimtech.edu', password: 'faculty123', role: 'FACULTY', department: 'Computer Science' },
    { name: 'Prof. Rajesh Kumar', email: 'kumar@vimtech.edu', password: 'faculty123', role: 'FACULTY', department: 'Computer Science' },
    { name: 'Dr. Anita Desai', email: 'desai@vimtech.edu', password: 'faculty123', role: 'FACULTY', department: 'Information Technology' }
  ];
  
  const facultyAccounts = [];
  for (const f of facultyList) {
    const act = await prisma.user.create({ data: f });
    facultyAccounts.push(act);
  }

  console.log("Creating Students...")
  const studentList = [
    { name: 'Rahul Sharma', email: 'rahul@student.edu', password: 'student123', role: 'STUDENT', department: 'Computer Science', year: '3rd Year' },
    { name: 'Priya Patel', email: 'priya@student.edu', password: 'student123', role: 'STUDENT', department: 'Information Technology', year: '2nd Year' },
    { name: 'Amit Singh', email: 'amit@student.edu', password: 'student123', role: 'STUDENT', department: 'BCA', year: '1st Year' },
    { name: 'Neha Gupta', email: 'neha@student.edu', password: 'student123', role: 'STUDENT', department: 'BCA', year: '2nd Year' },
    { name: 'Sanjay Reddy', email: 'sanjay@student.edu', password: 'student123', role: 'STUDENT', department: 'Computer Science', year: '4th Year' }
  ];

  const studentAccounts = [];
  for (const s of studentList) {
    const act = await prisma.user.create({ data: s });
    await prisma.userCounts.create({ data: { userId: act.id } }); // Init counts
    await prisma.leaderboard.create({ data: { userId: act.id, score: Math.floor(Math.random() * 500) } }); // Random score
    studentAccounts.push(act);
  }

  // 3. Create Teams
  console.log("Creating Teams...")
  const team1 = await prisma.team.create({
    data: { name: 'Alpha Devs', createdBy: studentAccounts[0].id }
  });
  await prisma.teamMember.createMany({
    data: [
      { userId: studentAccounts[0].id, teamId: team1.id, role: 'CREATOR' },
      { userId: studentAccounts[1].id, teamId: team1.id, role: 'MEMBER' }
    ]
  });

  // 4. Create Projects
  console.log("Creating Projects...")
  const projectsData = [
    { title: 'AI Study Assistant', description: 'A bot to help students parse PDFs into flashcards.', techStack: '["Python","Next.js","OpenAI"]', status: 'APPROVED', userIdx: 0, assignedIdx: 0 },
    { title: 'Smart Campus IoT', description: 'Monitor classroom occupancy.', techStack: '["C++","Arduino","React"]', status: 'IN_REVIEW', userIdx: 1, assignedIdx: 1 },
    { title: 'Crypto Wallet', description: 'A simple non-custodial wallet.', techStack: '["Solidity","Ethers.js"]', status: 'SUBMITTED', userIdx: 2, assignedIdx: null },
    { title: 'Task Manager MVP', description: 'Todo app for students.', techStack: '["React","Node"]', status: 'DRAFT', userIdx: 3, assignedIdx: null },
    { title: 'VR Chemistry Lab', description: 'Virtual reality simulations for chemistry experiments.', techStack: '["Unity","C#"]', status: 'APPROVED', userIdx: 4, assignedIdx: 2 }
  ];

  const createdProjects = [];
  for (const p of projectsData) {
    const proj = await prisma.project.create({
      data: {
        title: p.title,
        description: p.description,
        techStack: p.techStack,
        status: p.status,
        userId: studentAccounts[p.userIdx].id,
        assignedTo: p.assignedIdx !== null ? facultyAccounts[p.assignedIdx].id : null,
        views: Math.floor(Math.random() * 100),
      }
    });
    
    // Init project counts
    await prisma.projectCounts.create({
      data: { projectId: proj.id, viewCount: proj.views, likeCount: 0, bookmarkCount: 0, feedbackCount: 0 }
    });
    
    // Sync UserCounts
    await prisma.userCounts.update({
      where: { userId: studentAccounts[p.userIdx].id },
      data: { projectCount: { increment: 1 } }
    });

    createdProjects.push(proj);
  }

  // 5. Create Likes / Bookmarks / Feedback
  console.log("Spawning Actions (Likes/Bookmarks)...")
  
  // Rahul likes VR Lab
  await prisma.like.create({ data: { userId: studentAccounts[0].id, projectId: createdProjects[4].id } })
  await prisma.projectCounts.update({ where: { projectId: createdProjects[4].id }, data: { likeCount: { increment: 1 } } })
  await prisma.userCounts.update({ where: { userId: studentAccounts[0].id }, data: { likeCount: { increment: 1 } } })

  // Priya bookmarks AI Study
  await prisma.bookmark.create({ data: { userId: studentAccounts[1].id, projectId: createdProjects[0].id } })
  await prisma.projectCounts.update({ where: { projectId: createdProjects[0].id }, data: { bookmarkCount: { increment: 1 } } })

  // Dr. Mehta feedback on AI Study
  console.log("Spawning Feedback...")
  await prisma.feedback.create({
    data: {
      content: 'Excellent implementation of the OpenAI API. Could improve error handling.',
      rating: 4.5,
      projectId: createdProjects[0].id,
      fromUserId: facultyAccounts[0].id,
      toUserId: studentAccounts[0].id
    }
  });
  await prisma.projectCounts.update({ where: { projectId: createdProjects[0].id }, data: { feedbackCount: { increment: 1 } } });


  // 6. Notifications
  console.log("Spawning Notifications...")
  await prisma.notification.create({
    data: {
      userId: studentAccounts[0].id,
      title: 'Project Approved!',
      message: 'Dr. Priya Mehta approved AI Study Assistant.',
      type: 'SUCCESS'
    }
  });

  console.log("✅ SEEDING COMPLETE!");
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
