import { Prisma } from '@prisma/client';
import prisma from '../config/prisma.js';

class ProductService {
  async getAllProducts(query = {}) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.max(1, Number(query.limit) || 10);
    const sortBy = query.sortBy || 'createdAt';
    const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';
    const search = query.q || query.search || '';

    const where = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { slug: { contains: search, mode: 'insensitive' } },
        { shortDescription: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (query.category) {
      where.category = { slug: query.category };
    }

    if (query.featured !== undefined) {
      where.featured = query.featured === 'true' || query.featured === true;
    }

    if (query.status !== undefined) {
      where.status = query.status === 'true' || query.status === true;
    }

    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      where.price = {};
      if (query.minPrice !== undefined) {
        where.price.gte = new Prisma.Decimal(String(query.minPrice));
      }
      if (query.maxPrice !== undefined) {
        where.price.lte = new Prisma.Decimal(String(query.maxPrice));
      }
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: true,
          images: true,
        },
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    return {
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getProductById(id) {
    return prisma.product.findUnique({
      where: { id: Number(id) },
      include: {
        category: true,
        images: true,
      },
    });
  }

  async getProductsByCategorySlug(slug) {
    return prisma.product.findMany({
      where: {
        category: { slug },
      },
      include: {
        category: true,
        images: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getFeaturedProducts() {
    return prisma.product.findMany({
      where: {
        featured: true,
        status: true,
      },
      include: {
        category: true,
        images: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async searchProducts(search) {
    return prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { slug: { contains: search, mode: 'insensitive' } },
          { shortDescription: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      },
      include: {
        category: true,
        images: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createProduct(data) {
    return prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        shortDescription: data.shortDescription,
        description: data.description,
        price: new Prisma.Decimal(String(data.price)),
        discount: Number(data.discount || 0),
        stock: Number(data.stock || 0),
        featured: data.featured ?? false,
        customizationAvailable: data.customizationAvailable ?? false,
        material: data.material,
        status: data.status ?? true,
        categoryId: data.categoryId ? Number(data.categoryId) : null,
      },
      include: {
        category: true,
        images: true,
      },
    });
  }

  async updateProduct(id, data) {
    const updateData = {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.slug !== undefined && { slug: data.slug }),
      ...(data.shortDescription !== undefined && { shortDescription: data.shortDescription }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.price !== undefined && { price: new Prisma.Decimal(String(data.price)) }),
      ...(data.discount !== undefined && { discount: Number(data.discount) }),
      ...(data.stock !== undefined && { stock: Number(data.stock) }),
      ...(data.featured !== undefined && { featured: data.featured }),
      ...(data.customizationAvailable !== undefined && { customizationAvailable: data.customizationAvailable }),
      ...(data.material !== undefined && { material: data.material }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.categoryId !== undefined && { categoryId: data.categoryId ? Number(data.categoryId) : null }),
    };

    return prisma.product.update({
      where: { id: Number(id) },
      data: updateData,
      include: {
        category: true,
        images: true,
      },
    });
  }

  async deleteProduct(id) {
    return prisma.product.delete({
      where: { id: Number(id) },
    });
  }
}

export default new ProductService();
