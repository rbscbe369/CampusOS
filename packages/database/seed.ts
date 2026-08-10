import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const institutionId = '11111111-1111-1111-1111-111111111111';

  console.log('Seeding Global Institution...');

  // 0. Create Organization Level
  await prisma.organizationLevelType.upsert({
    where: { id: 'CAMPUS' },
    update: {},
    create: {
      id: 'CAMPUS',
      name: 'Campus Level',
      code: 'CAMPUS',
      levelIndex: 3
    }
  });

  // 1. Create Organization Unit (For the hierarchy dropdown)
  await prisma.organizationUnit.upsert({
    where: { id: institutionId },
    update: {},
    create: {
      id: institutionId,
      code: 'CAM-OS-01',
      name: 'Cambridge Global Campus',
      levelId: 'CAMPUS',
      lineagePath: '/',
      status: 'ACTIVE'
    }
  });

  // 2. Create Institution (For the Student mapping)
  await prisma.institution.upsert({
    where: { id: institutionId },
    update: {},
    create: {
      id: institutionId,
      code: 'CAM-OS-01',
      name: 'Cambridge Global Campus',
      institutionType: 'UNIVERSITY',
      status: 'ACTIVE'
    }
  });

  console.log('Successfully seeded Cambridge Global Campus!');
}

main()
  .catch((e) => {
    console.error(e);
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
