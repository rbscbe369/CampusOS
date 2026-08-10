import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@campusos.com';
  const username = 'admin';
  const plainPassword = 'password123';

  // Wipe existing user just in case
  await prisma.user.deleteMany({
    where: {
      OR: [{ email }, { username }]
    }
  });

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(plainPassword, salt);

  await prisma.user.create({
    data: {
      email,
      username,
      passwordHash,
      status: 'ACTIVE',
    }
  });

  console.log('Admin user created successfully!');
  console.log('Email:', email);
  console.log('Password:', plainPassword);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
