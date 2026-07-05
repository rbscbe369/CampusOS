import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Database...');

  // 1. Create System Institution
  const institution = await prisma.institution.upsert({
    where: { code: 'SYS-001' },
    update: {},
    create: {
      code: 'SYS-001',
      name: 'System Default Institution',
      shortName: 'SYS',
      institutionType: 'UNIVERSITY',
    },
  });

  // 2. Create SUPERADMIN Role
  const role = await prisma.role.upsert({
    where: { institutionId_name: { name: 'SUPERADMIN', institutionId: institution.id } },
    update: {},
    create: {
      name: 'SUPERADMIN',
      description: 'Super Administrator',
      institutionId: institution.id,
    },
  });

  // 3. Create Admin User
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'admin@campusos.com' },
    update: {
      passwordHash: hashedPassword,
    },
    create: {
      email: 'admin@campusos.com',
      username: 'admin',
      passwordHash: hashedPassword,
      status: 'ACTIVE',
      institutionId: institution.id,
    },
  });

  // 4. Link User to Role
  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: user.id,
        roleId: role.id,
      }
    },
    update: {},
    create: {
      userId: user.id,
      roleId: role.id,
    }
  });

  console.log('✅ Seeding complete. User: admin@campusos.com | Pass: admin123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
