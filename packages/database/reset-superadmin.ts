import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const adminUser = await prisma.user.findUnique({
    where: { email: 'admin@campusos.com' }
  });

  if (!adminUser) {
    throw new Error('No admin user');
  }

  await prisma.user.update({
    where: { email: 'superadmin@campusos.com' },
    data: { passwordHash: adminUser.passwordHash }
  });

  console.log('Superadmin password reset successfully to match admin user (password123)');
}

main().catch(console.error).finally(() => prisma.$disconnect());
