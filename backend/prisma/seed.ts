import { prisma } from '../src/lib/prisma';

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();

  await prisma.product.createMany({
    data: [
      {
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling over-ear wireless headphones.',
        price: 14999,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        category: 'Electronics',
        stock: 15,
      },
      {
        name: 'Smart Watch',
        description: 'Track fitness, notifications, and daily activity with style.',
        price: 19999,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
        category: 'Wearables',
        stock: 10,
      },
      {
        name: 'Minimal Sneakers',
        description: 'Comfortable and stylish sneakers for everyday wear.',
        price: 8999,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
        category: 'Fashion',
        stock: 20,
      },
      {
        name: 'Travel Backpack',
        description: 'Spacious backpack with laptop compartment and water resistance.',
        price: 5999,
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
        category: 'Accessories',
        stock: 12,
      },
      {
        name: 'Desk Lamp',
        description: 'Modern LED desk lamp with adjustable brightness.',
        price: 3999,
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
        category: 'Home',
        stock: 18,
      },
      {
        name: 'Gaming Mouse',
        description: 'Ergonomic mouse with RGB lighting and precision tracking.',
        price: 4999,
        image: 'https://images.unsplash.com/photo-1613141411244-0e4ac259d217?auto=format&fit=crop&w=800&q=80',
        category: 'Electronics',
        stock: 25,
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Portable speaker with rich bass and all-day battery life.',
        price: 6999,
        image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=80',
        category: 'Electronics',
        stock: 16,
      },
      {
        name: 'Running Jacket',
        description: 'Lightweight performance jacket for workouts and travel.',
        price: 4599,
        image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=800&q=80',
        category: 'Fashion',
        stock: 11,
      },
      {
        name: 'Sunglasses',
        description: 'Classic frame sunglasses with UV protection.',
        price: 2499,
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
        category: 'Accessories',
        stock: 22,
      },
      {
        name: 'Coffee Mug Set',
        description: 'Minimal ceramic mug set perfect for home or office.',
        price: 1899,
        image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
        category: 'Home',
        stock: 30,
      },
      {
        name: 'Mechanical Keyboard',
        description: 'Tactile mechanical keyboard built for speed and comfort.',
        price: 8499,
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80',
        category: 'Electronics',
        stock: 13,
      },
      {
        name: 'Leather Wallet',
        description: 'Slim premium wallet with clean stitched finish.',
        price: 2799,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
        category: 'Accessories',
        stock: 17,
      },
      {
        name: 'Office Chair',
        description: 'Ergonomic chair designed for long work sessions.',
        price: 12999,
        image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=800&q=80',
        category: 'Home',
        stock: 7,
      },
      {
        name: 'Fitness Band',
        description: 'Track heart rate, sleep, and daily activities with ease.',
        price: 3499,
        image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?auto=format&fit=crop&w=800&q=80',
        category: 'Wearables',
        stock: 21,
      },
      {
        name: 'Casual T-Shirt',
        description: 'Soft cotton t-shirt with a clean regular fit.',
        price: 1599,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
        category: 'Fashion',
        stock: 28,
      },
      {
        name: 'Laptop Sleeve',
        description: 'Protective sleeve with padded interior and sleek design.',
        price: 2299,
        image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80',
        category: 'Accessories',
        stock: 19,
      },
    ],
  });

  console.log('Seed completed');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });