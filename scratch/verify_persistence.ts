
import { PrismaClient } from '@prisma/client'
import { execSync } from 'child_process'

const prisma = new PrismaClient()

async function verifyFix() {
  const testEmail = 'persistence-test@vimtech.edu'
  const testUSN = 'VERIFY_V1'

  console.log('--- VERIFICATION START ---')
  
  // 1. Ensure clean slate for test user
  await prisma.student.deleteMany({ where: { email: testEmail } }).catch(() => {})
  
  // 2. Create the student (Simulating Registration)
  console.log('Registering test student...')
  await prisma.student.create({
    data: {
      name: 'Persistence Test',
      email: testEmail,
      usn: testUSN,
      password: 'password123',
      department: 'BCA',
      institution: 'Vimtech'
    }
  })
  
  let count = await prisma.student.count({ where: { email: testEmail } })
  console.log('Number of test students after registration:', count)
  if (count === 0) throw new Error('Registration failed')

  // 3. Run the seed (Simulating server reset/seed event)
  console.log('Running non-destructive seed...')
  try {
    execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' })
    console.log('Seed completed.')
  } catch (err) {
    console.error('Seed execution failed:', err)
  }

  // 4. Verify student STILL exists
  count = await prisma.student.count({ where: { email: testEmail } })
  console.log('Number of test students after seeding:', count)
  
  if (count === 1) {
    console.log('✅ SUCCESS: Registered student persisted after seeding!')
  } else {
    console.error('❌ FAILURE: Registered student was wiped by seeding!')
  }
}

verifyFix()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })
