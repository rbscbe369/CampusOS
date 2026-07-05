import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Academic Master Data...');

  // 1. Get default institution
  const institution = await prisma.institution.findFirst({
    where: { code: 'SYS-001' }
  });

  if (!institution) {
    throw new Error('Run seed.ts first to create the base Institution');
  }

  // 2. Department
  const dept = await prisma.department.upsert({
    where: { institutionId_code: { institutionId: institution.id, code: 'CSE' } },
    update: {},
    create: {
      institutionId: institution.id,
      code: 'CSE',
      name: 'Computer Science and Engineering',
    }
  });

  // 3. Program
  const program = await prisma.program.upsert({
    // no unique constraint mentioned for program except UUID, so let's try finding it first
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      departmentId: dept.id,
      code: 'BTECH-CSE',
      name: 'B.Tech in Computer Science',
    }
  });

  // 4. Course
  const course = await prisma.course.upsert({
    where: { id: '00000000-0000-0000-0000-000000000002' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000002',
      programId: program.id,
      code: 'BTECH-CSE-CORE',
      name: 'B.Tech CSE Core Curriculum',
    }
  });

  // 5. Academic Year
  const academicYear = await prisma.academicYear.upsert({
    where: { id: '00000000-0000-0000-0000-000000000003' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000003',
      institutionId: institution.id,
      name: '2026-2027',
      startDate: new Date('2026-08-01T00:00:00Z'),
      endDate: new Date('2027-05-31T00:00:00Z'),
      isCurrent: true,
    }
  });

  // 6. Batch
  const batch = await prisma.batch.upsert({
    where: { id: '00000000-0000-0000-0000-000000000004' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000004',
      academicYearId: academicYear.id,
      name: 'Class of 2030',
    }
  });

  // 7. Semester
  const semester = await prisma.semester.upsert({
    where: { id: '00000000-0000-0000-0000-000000000005' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000005',
      courseId: course.id,
      semesterNumber: 1,
      name: 'Fall 2026 (Sem 1)',
      orderIndex: 1,
    }
  });

  // 8. Section
  const section = await prisma.section.upsert({
    where: { id: '00000000-0000-0000-0000-000000000006' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000006',
      semesterId: semester.id,
      name: 'Section A',
    }
  });

  // 9. Faculty
  const faculty1 = await prisma.faculty.upsert({
    where: { institutionId_employeeCode: { institutionId: institution.id, employeeCode: 'EMP-001' } },
    update: {},
    create: {
      institutionId: institution.id,
      departmentId: dept.id,
      employeeCode: 'EMP-001',
      firstName: 'Alan',
      lastName: 'Turing',
      email: 'alan.turing@campusos.com',
    }
  });

  const faculty2 = await prisma.faculty.upsert({
    where: { institutionId_employeeCode: { institutionId: institution.id, employeeCode: 'EMP-002' } },
    update: {},
    create: {
      institutionId: institution.id,
      departmentId: dept.id,
      employeeCode: 'EMP-002',
      firstName: 'Grace',
      lastName: 'Hopper',
      email: 'grace.hopper@campusos.com',
    }
  });

  // 10. Subjects
  const subject1 = await prisma.subject.upsert({
    where: { institutionId_code: { institutionId: institution.id, code: 'CS101' } },
    update: {},
    create: {
      institutionId: institution.id,
      departmentId: dept.id,
      programId: program.id,
      semesterId: semester.id,
      code: 'CS101',
      name: 'Introduction to Computer Science',
      shortName: 'Intro to CS',
      weeklyHours: 4,
    }
  });

  const subject2 = await prisma.subject.upsert({
    where: { institutionId_code: { institutionId: institution.id, code: 'CS102' } },
    update: {},
    create: {
      institutionId: institution.id,
      departmentId: dept.id,
      programId: program.id,
      semesterId: semester.id,
      code: 'CS102',
      name: 'Data Structures and Algorithms',
      shortName: 'DSA',
      weeklyHours: 5,
    }
  });

  // 11. Resource (Room)
  const room = await prisma.resource.upsert({
    where: { institutionId_code: { institutionId: institution.id, code: 'LH-101' } },
    update: {},
    create: {
      institutionId: institution.id,
      code: 'LH-101',
      name: 'Lecture Hall 101',
      resourceType: 'CLASSROOM',
      capacity: 60,
    }
  });

  // 12. Shift & TimeBlocks
  const shift = await prisma.shift.upsert({
    where: { institutionId_code: { institutionId: institution.id, code: 'MORNING' } },
    update: {},
    create: {
      institutionId: institution.id,
      code: 'MORNING',
      name: 'Morning Shift',
      startTime: '08:00',
      endTime: '13:00',
    }
  });

  const timeBlocks = [
    { seq: 1, start: '08:00', end: '09:00', type: 'TEACHING' },
    { seq: 2, start: '09:00', end: '10:00', type: 'TEACHING' },
    { seq: 3, start: '10:00', end: '11:00', type: 'TEACHING' },
    { seq: 4, start: '11:00', end: '12:00', type: 'TEACHING' },
  ];

  for (const tb of timeBlocks) {
    await prisma.timeBlock.upsert({
      where: { id: `00000000-0000-0000-0001-00000000000${tb.seq}` },
      update: {},
      create: {
        id: `00000000-0000-0000-0001-00000000000${tb.seq}`,
        shiftId: shift.id,
        sequence: tb.seq,
        blockType: tb.type,
        startTime: tb.start,
        endTime: tb.end,
        durationMinutes: 60,
        displayName: `Period ${tb.seq}`,
      }
    });
  }

  console.log('✅ Academic Master Data seeded successfully!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
