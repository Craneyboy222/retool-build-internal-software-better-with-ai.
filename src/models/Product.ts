import prisma from '../lib/database';

export async function getToolById(id: number) {
  return prisma.tool.findUnique({ where: { id } });
}

export async function createTool(name: string, createdBy: number) {
  return prisma.tool.create({
    data: {
      name,
      createdBy,
    },
  });
}