import { prisma } from '../lib/prisma';

type OrderItemInput = {
  productId: string;
  quantity: number;
};

export const createOrderService = async (items: OrderItemInput[]) => {
  // Fetch products
  const productIds = items.map((item) => item.productId);

  const products = await prisma.product.findMany({
    where: {
      id: { in: productIds },
    },
  });

  // Calculate total
  let totalAmount = 0;

  const orderItemsData = items.map((item) => {
    const product = products.find((p) => p.id === item.productId);

    if (!product) {
      throw new Error(`Product not found: ${item.productId}`);
    }

    const itemTotal = product.price * item.quantity;
    totalAmount += itemTotal;

    return {
      productId: product.id,
      quantity: item.quantity,
      price: product.price, // snapshot price
    };
  });

  // Create order
  const order = await prisma.order.create({
    data: {
      totalAmount,
      items: {
        create: orderItemsData,
      },
    },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  return order;
};

export const getOrdersService = async () => {
  return await prisma.order.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });
};