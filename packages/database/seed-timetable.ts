import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const institutionId = '11111111-1111-1111-1111-111111111111';

  console.log('Seeding Timetable Dependencies...');

  // 1. Academic Year
  const ayId = '44444444-4444-4444-4444-444444444444';
  const ay = await prisma.academicYear.upsert({
    where: { id: ayId },
    update: {},
    create: {
      id: ayId,
      institutionId,
      name: 'Academic Year 2026-2027',
      startDate: new Date('2026-08-01'),
      endDate: new Date('2027-05-31')
    }
  });

  // 2. Working Pattern & Shift
  const wpId = '55555555-5555-5555-5555-555555555555';
  const wp = await prisma.workingPattern.upsert({
    where: { id: wpId },
    update: {},
    create: {
      id: wpId,
      institutionId,
      name: 'Monday to Saturday',
      patternType: 'WEEKLY',
      config: { days: ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'] }
    }
  });

  const shiftId = '66666666-6666-6666-6666-666666666666';
  const shift = await prisma.shift.upsert({
    where: { id: shiftId },
    update: {},
    create: {
      id: shiftId,
      institutionId,
      code: 'DAY',
      name: 'Day Shift',
      startTime: '09:00',
      endTime: '15:00'
    }
  });

  // 3. Time Blocks
  const timeBlocksData = [
    { seq: 1, type: 'TEACHING', start: '09:00', end: '10:00', dur: 60, name: 'Period 1' },
    { seq: 2, type: 'TEACHING', start: '10:00', end: '11:00', dur: 60, name: 'Period 2' },
    { seq: 3, type: 'LUNCH', start: '11:00', end: '12:00', dur: 60, name: 'Lunch Break' },
    { seq: 4, type: 'TEACHING', start: '12:00', end: '13:00', dur: 60, name: 'Period 3' },
    { seq: 5, type: 'TEACHING', start: '13:00', end: '14:00', dur: 60, name: 'Period 4' }
  ];
  for (const tb of timeBlocksData) {
    const existing = await prisma.timeBlock.findFirst({ where: { shiftId: shift.id, sequence: tb.seq }});
    if (!existing) {
      await prisma.timeBlock.create({
        data: {
          shiftId: shift.id,
          sequence: tb.seq,
          blockType: tb.type,
          startTime: tb.start,
          endTime: tb.end,
          durationMinutes: tb.dur,
          displayName: tb.name
        }
      });
    }
  }

  // 4. Subjects
  const subject1 = await prisma.subject.upsert({
    where: { institutionId_code: { institutionId, code: 'CS101' } },
    update: {},
    create: { institutionId, code: 'CS101', name: 'Computer Science 101' }
  });
  const subject2 = await prisma.subject.upsert({
    where: { institutionId_code: { institutionId, code: 'MATH201' } },
    update: {},
    create: { institutionId, code: 'MATH201', name: 'Advanced Calculus' }
  });

  // 5. Faculty
  const faculty1 = await prisma.faculty.upsert({
    where: { institutionId_employeeCode: { institutionId, employeeCode: 'EMP-001' } },
    update: {},
    create: { institutionId, employeeCode: 'EMP-001', firstName: 'Alan', lastName: 'Turing', email: 'alan@campusos.com' }
  });
  const faculty2 = await prisma.faculty.upsert({
    where: { institutionId_employeeCode: { institutionId, employeeCode: 'EMP-002' } },
    update: {},
    create: { institutionId, employeeCode: 'EMP-002', firstName: 'Ada', lastName: 'Lovelace', email: 'ada@campusos.com' }
  });

  // 6. Resource (Room)
  const room1 = await prisma.resource.upsert({
    where: { institutionId_code: { institutionId, code: 'ROOM-101' } },
    update: {},
    create: { institutionId, code: 'ROOM-101', name: 'Turing Hall', resourceType: 'CLASSROOM' }
  });
  const room2 = await prisma.resource.upsert({
    where: { institutionId_code: { institutionId, code: 'ROOM-102' } },
    update: {},
    create: { institutionId, code: 'ROOM-102', name: 'Lovelace Lab', resourceType: 'LAB' }
  });

  // 7. Timetable & Version
  const timetableId = '22222222-2222-2222-2222-222222222222';
  const tt = await prisma.timetable.upsert({
    where: { id: timetableId },
    update: {},
    create: {
      id: timetableId,
      institutionId,
      academicYearId: ay.id,
      shiftId: shift.id,
      name: 'Computer Science - Fall 2026',
      status: 'PUBLISHED'
    }
  });

  const versionId = '33333333-3333-3333-3333-333333333333';
  await prisma.timetableVersion.upsert({
    where: { id: versionId },
    update: {},
    create: {
      id: versionId,
      timetableId: tt.id,
      versionNumber: 1,
      name: 'v1 - Final',
      isPublished: true
    }
  });

  console.log('Timetable dependencies seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
