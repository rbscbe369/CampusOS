import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Database with CampusOS Demo Data...');

  // 1. Institution
  const institution = await prisma.institution.upsert({
    where: { code: 'TECH-UNIV' },
    update: {},
    create: {
      code: 'TECH-UNIV',
      name: 'Global Institute of Technology',
      email: 'admin@techuniv.edu',
      status: 'ACTIVE',
    },
  });

  // 2. Campus
  const mainCampus = await prisma.campus.create({
    data: {
      institutionId: institution.id,
      code: 'MC',
      name: 'Main Campus',
      city: 'Metropolis',
      status: 'ACTIVE'
    }
  });

  // 3. Departments
  const deptCodes = ['CSE', 'ECE', 'MECH', 'CIVIL', 'IT', 'AI', 'MATH', 'PHY'];
  const depts = [];
  for (const code of deptCodes) {
    const d = await prisma.department.create({
      data: {
        institutionId: institution.id,
        campusId: mainCampus.id,
        code,
        name: `${code} Department`,
        status: 'ACTIVE'
      }
    });
    depts.push(d);
  }

  // 4. Faculty (3 per department = 24 Faculty)
  let employeeIdCounter = 1000;
  for (const dept of depts) {
    for (let i = 0; i < 3; i++) {
      await prisma.faculty.create({
        data: {
          institutionId: institution.id,
          employeeCode: `EMP${employeeIdCounter++}`,
          firstName: 'Dr. Faculty',
          lastName: `${dept.code} ${i + 1}`,
          email: `emp${employeeIdCounter}@techuniv.edu`,
          departmentId: dept.id,
          status: 'ACTIVE'
        }
      });
    }
  }

  // 5. Students (600 total, spread across departments)
  let studentCounter = 2026001;
  const studentsToCreate = [];
  for (let i = 0; i < 600; i++) {
    const dept = depts[i % depts.length];
    studentsToCreate.push({
      institutionId: institution.id,
      admissionNumber: `ADM${studentCounter++}`,
      firstName: 'Student',
      lastName: `${i + 1}`,
      email: `student${studentCounter}@student.techuniv.edu`,
      status: 'ACTIVE'
    });
  }
  
  await prisma.student.createMany({
    data: studentsToCreate,
    skipDuplicates: true
  });

  console.log('Successfully seeded 1 Institution, 1 Campus, 8 Departments, 24 Faculty, and 600 Students.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
