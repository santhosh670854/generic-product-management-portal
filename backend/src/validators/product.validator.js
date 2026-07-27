import prisma from '../config/prisma.js';
import { errorResponse } from '../utils/response.js';

export const validateProduct = async (req, res, next) => {
  const { name, slug, price, stock, categoryId } = req.body;

  if (!name || typeof name !== 'string' || name.trim() === '') {
    return errorResponse(res, 400, 'Product name is required');
  }

  if (!slug || typeof slug !== 'string' || slug.trim() === '') {
    return errorResponse(res, 400, 'Product slug is required');
  }

  if (price === undefined || price === null || Number.isNaN(Number(price)) || Number(price) <= 0) {
    return errorResponse(res, 400, 'Price must be greater than 0');
  }

  if (stock !== undefined && (!Number.isInteger(Number(stock)) || Number(stock) < 0)) {
    return errorResponse(res, 400, 'Stock must be a non-negative integer');
  }

  if (categoryId !== undefined && categoryId !== null && categoryId !== '') {
    const category = await prisma.category.findUnique({ where: { id: Number(categoryId) } });
    if (!category) {
      return errorResponse(res, 400, 'Category must exist');
    }
  }

  next();
};
