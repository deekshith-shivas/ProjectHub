
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const students = await prisma.student.findMany()
  console.log('Students in DB:', students.length)
  students.forEach(s => {
    console.log(`- ${s.name} (${s.email})`)
  })
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
