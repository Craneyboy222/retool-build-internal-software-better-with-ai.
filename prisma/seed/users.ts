/* User seed data */

import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
  await prisma.user.createMany({
    data: [
      { username: 'admin', password_hash: '$2b$10$...', role: 'admin' },
      { username: 'dev_user', password_hash: '$2b$10$...', role: 'developer' }
    ],
    skipDuplicates: true,
  });
}