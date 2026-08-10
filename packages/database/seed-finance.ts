import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const institutionId = '11111111-1111-1111-1111-111111111111';
  
  console.log('Seeding Finance Data...');

  // Get Academic Year
  const ay = await prisma.academicYear.findFirst({
    where: { institutionId }
  });

  if (!ay) {
    throw new Error('No Academic Year found! Run seed-timetable.ts first.');
  }

  // Get First Student
  let student = await prisma.student.findFirst({
    where: { institutionId }
  });

  if (!student) {
    console.log('No student found. Creating a mock student...');
    
    student = await prisma.student.create({
      data: {
        institutionId,
        admissionNumber: 'ADM-2026-001',
        firstName: 'John',
        lastName: 'Doe',
      }
    });
  }

  // 1. Fee Template
  const template = await prisma.feeTemplate.upsert({
    where: { institutionId_code: { institutionId, code: 'TUI-FALL-26' } },
    update: {},
    create: {
      institutionId,
      code: 'TUI-FALL-26',
      name: 'Fall 2026 Tuition Fee',
      description: 'Standard tuition fee for Fall 2026 semester',
      feeType: 'TUITION',
    }
  });

  // 2. Fee Structure
  const feeStructure = await prisma.feeStructure.create({
    data: {
      feeTemplateId: template.id,
      academicYearId: ay.id,
      amount: 5000.00
    }
  });

  // 3. Invoice
  const invoice1 = await prisma.invoice.create({
    data: {
      studentId: student.id,
      feeStructureId: feeStructure.id,
      invoiceNumber: 'INV-2026-001',
      issueDate: new Date('2026-07-01T00:00:00Z'),
      dueDate: new Date('2026-08-01T00:00:00Z'),
      totalAmount: 5000.00,
      amountPaid: 0,
      status: 'PENDING'
    }
  });

  // 4. Paid Invoice
  const invoice2 = await prisma.invoice.create({
    data: {
      studentId: student.id,
      feeStructureId: feeStructure.id,
      invoiceNumber: 'INV-2026-002',
      issueDate: new Date('2026-06-01T00:00:00Z'),
      dueDate: new Date('2026-07-01T00:00:00Z'),
      totalAmount: 5000.00,
      amountPaid: 5000.00,
      status: 'PAID'
    }
  });

  // 5. Payment Transaction
  await prisma.paymentTransaction.create({
    data: {
      invoiceId: invoice2.id,
      transactionId: 'TXN-ABC-12345',
      amount: 5000.00,
      paymentMethod: 'CREDIT_CARD',
      status: 'SUCCESS'
    }
  });

  console.log('Finance seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
