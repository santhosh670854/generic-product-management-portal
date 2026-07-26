import prisma from '../config/prisma.js';

class CategoryService {
  async getAllCategories() {
    return prisma.category.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async getCategoryById(id) {
    return prisma.category.findUnique({
      where: { id: Number(id) },
    });
  }

  async createCategory(data) {
    return prisma.category.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        image: data.image,
        status: data.status ?? true,
      },
    });
  }

  async updateCategory(id, data) {
    return prisma.category.update({
      where: { id: Number(id) },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.slug && { slug: data.slug }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.image !== undefined && { image: data.image }),
        ...(data.status !== undefined && { status: data.status }),
      },
    });
  }

  async deleteCategory(id) {
    return prisma.category.delete({
      where: { id: Number(id) },
    });
  }
}

export default new CategoryService();
