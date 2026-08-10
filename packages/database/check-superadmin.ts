import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const superAdmin = await prisma.user.findUnique({
    where: { email: 'superadmin@campusos.com' }
  });
  console.log('SuperAdmin Record:', superAdmin);
}

main().catch(console.error).finally(() => prisma.$disconnect());
