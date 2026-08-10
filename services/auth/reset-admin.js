const { PrismaClient } = require('@campusos/database');
const bcrypt = require('bcryptjs');

async function main() {
  const prisma = new PrismaClient();
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash('Admin@123', salt);
  
  const user = await prisma.user.update({
    where: { email: 'superadmin@campusos.com' },
    data: { passwordHash: hash }
  });
  console.log('Updated user:', user.email);
}

main().catch(console.error);
