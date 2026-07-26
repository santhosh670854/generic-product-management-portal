const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:skvr143sv@localhost:5432/generic-product-management-portal?schema=public',
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.businessSettings.deleteMany();
  await prisma.inquiry.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const adminUser = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'ADMIN',
    },
  });

  const category = await prisma.category.create({
    data: {
      name: 'Resin Art',
      slug: 'resin-art',
      description: 'Handmade resin craft products',
      image: 'https://example.com/resin-art.jpg',
      status: true,
    },
  });

  const product = await prisma.product.create({
    data: {
      name: 'Custom Resin Keychain',
      slug: 'custom-resin-keychain',
      shortDescription: 'Personalized resin keychain',
      description: 'A handmade personalized resin keychain for gifts and decor.',
      price: 12.5,
      discount: 10,
      stock: 25,
      featured: true,
      customizationAvailable: true,
      material: 'Resin',
      status: true,
      categoryId: category.id,
    },
  });

  await prisma.productImage.createMany({
    data: [
      { imageUrl: 'https://example.com/keychain-1.jpg', productId: product.id },
      { imageUrl: 'https://example.com/keychain-2.jpg', productId: product.id },
    ],
  });

  await prisma.inquiry.create({
    data: {
      customerName: 'Sara',
      phone: '9876543210',
      email: 'sara@example.com',
      message: 'I want a custom color combination.',
      status: 'PENDING',
      productId: product.id,
    },
  });

  await prisma.businessSettings.create({
    data: {
      businessName: 'CraftHub',
      logo: 'https://example.com/logo.png',
      phone: '9876543210',
      email: 'contact@crafthub.com',
      instagram: '@crafthub',
      whatsapp: '9876543210',
      address: 'Main Street, Chennai',
      about: 'Handmade custom gifts and home decor.',
    },
  });

  console.log('Seed data inserted successfully');
  console.log({ adminUser });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
