import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const projectId = "cmnvrusew000jqu74y0r55r1i";
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: { faculty: true, student: true }
  });

  console.log("PROJECT DETAILS:");
  console.log(JSON.stringify(project, null, 2));

  const faculty = await prisma.faculty.findMany();
  console.log("\nALL FACULTY:");
  console.log(JSON.stringify(faculty.map(f => ({ id: f.id, name: f.name })), null, 2));
}

main();
