import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash('password123', salt);

  await prisma.user.update({
    where: { email: 'superadmin@campusos.com' },
    data: { passwordHash: hash }
  });

  console.log('Successfully hashed and set password123 for superadmin@campusos.com');
}

main().catch(console.error).finally(() => prisma.$disconnect());
