import { prisma } from '../lib/prisma';

export const getAllProductsService = async () => {
  return await prisma.product.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
};

export const getProductByIdService = async (id: string) => {
  return await prisma.product.findUnique({
    where: { id },
  });
};