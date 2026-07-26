import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:skvr143sv@localhost:5432/generic-product-management-portal?schema=public',
});

const prisma = new PrismaClient({ adapter });

export default prisma;
