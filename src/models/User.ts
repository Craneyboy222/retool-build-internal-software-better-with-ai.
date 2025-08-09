import prisma from '../lib/database';

export async function getUserById(id: number) {
  return prisma.user.findUnique({ where: { id } });
}

export async function createUser(username: string, passwordHash: string, role: string) {
  return prisma.user.create({
    data: {
      username,
      passwordHash,
      role,
    },
  });
}