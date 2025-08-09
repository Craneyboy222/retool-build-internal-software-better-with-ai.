/* Basic seed data */

import { PrismaClient } from '@prisma/client';
import { seedUsers } from './seed/users';
import { seedTools } from './seed/tools';

const prisma = new PrismaClient();

async function main() {
  await seedUsers(prisma);
  await seedTools(prisma);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });