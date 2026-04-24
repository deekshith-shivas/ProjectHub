
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function testRegistration() {
  const testEmail = 'test-new-student@gmail.com'
  const testUSN = 'TEST_USN_123'

  console.log('--- TEST REGISTRATION ---')
  
  // Cleanup if exists
  await prisma.student.deleteMany({ where: { email: testEmail } }).catch(() => {})
  
  try {
    const student = await prisma.student.create({
      data: {
        name: 'Test Student',
        email: testEmail,
        usn: testUSN,
        password: 'password123',
        department: 'BCA',
        institution: 'Test Inst'
      }
    })
    console.log('Successfully created student:', student.id)
    
    const found = await prisma.student.findUnique({ where: { email: testEmail } })
    console.log('Found student in DB:', found ? 'YES' : 'NO')
    
    if (found) {
        console.log('Details:', JSON.stringify(found, null, 2))
    }
  } catch (err) {
    console.error('Registration failed:', err)
  }
}

testRegistration()
  .finally(async () => {
    await prisma.$disconnect()
  })
