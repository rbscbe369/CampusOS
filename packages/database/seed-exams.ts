import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const institutionId = '11111111-1111-1111-1111-111111111111';
  
  console.log('Seeding Examinations...');

  // Get Academic Year
  const ay = await prisma.academicYear.findFirst({
    where: { institutionId }
  });

  if (!ay) {
    throw new Error('No Academic Year found! Run seed-timetable.ts first.');
  }

  // Get Subjects
  const subject1 = await prisma.subject.findUnique({
    where: { institutionId_code: { institutionId, code: 'CS101' } }
  });
  const subject2 = await prisma.subject.findUnique({
    where: { institutionId_code: { institutionId, code: 'MATH201' } }
  });

  if (!subject1 || !subject2) {
    throw new Error('Subjects not found! Run seed-timetable.ts first.');
  }

  const examId = '44444444-4444-4444-4444-444444444444';
  const versionId = '44444444-4444-4444-4444-444444444445';

  const exam = await prisma.examination.upsert({
    where: { institutionId_code: { institutionId, code: 'FALL26-MID' } },
    update: {},
    create: {
      id: examId,
      institutionId,
      academicYearId: ay.id,
      code: 'FALL26-MID',
      name: 'Fall 2026 Mid-Term Examination',
      examType: 'MID_TERM',
      status: 'PUBLISHED',
      startDate: new Date('2026-10-15T00:00:00.000Z'),
      endDate: new Date('2026-10-25T00:00:00.000Z')
    }
  });

  const version = await prisma.examinationVersion.upsert({
    where: { id: versionId },
    update: {},
    create: {
      id: versionId,
      examinationId: examId,
      versionNumber: 1,
      name: 'Final Schedule v1.0',
      isPublished: true
    }
  });

  // Create Sessions
  const session1 = await prisma.examinationSession.upsert({
    where: { id: '44444444-4444-4444-4444-444444444446' },
    update: {},
    create: {
      id: '44444444-4444-4444-4444-444444444446',
      versionId,
      date: new Date('2026-10-15T00:00:00.000Z'),
      sessionType: 'MORNING',
      startTime: '09:00',
      endTime: '12:00'
    }
  });

  const session2 = await prisma.examinationSession.upsert({
    where: { id: '44444444-4444-4444-4444-444444444447' },
    update: {},
    create: {
      id: '44444444-4444-4444-4444-444444444447',
      versionId,
      date: new Date('2026-10-16T00:00:00.000Z'),
      sessionType: 'AFTERNOON',
      startTime: '13:00',
      endTime: '16:00'
    }
  });

  // Create Papers
  await prisma.examinationPaper.create({
    data: {
      sessionId: session1.id,
      subjectId: subject1.id,
      durationMinutes: 180,
      maximumMarks: 100,
      passMarks: 40
    }
  });

  await prisma.examinationPaper.create({
    data: {
      sessionId: session2.id,
      subjectId: subject2.id,
      durationMinutes: 180,
      maximumMarks: 100,
      passMarks: 40
    }
  });

  console.log('Examinations seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
