import { errorResponse } from '../utils/response.js';

export const validateProduct = (req, res, next) => {
  const { name, slug, price } = req.body;

  if (!name || typeof name !== 'string' || name.trim() === '') {
    return errorResponse(res, 400, 'Product name is required');
  }

  if (!slug || typeof slug !== 'string' || slug.trim() === '') {
    return errorResponse(res, 400, 'Product slug is required');
  }

  if (price === undefined || price === null || Number.isNaN(Number(price))) {
    return errorResponse(res, 400, 'Product price is required and must be a valid number');
  }

  if (req.body.stock !== undefined && (!Number.isInteger(Number(req.body.stock)) || Number(req.body.stock) < 0)) {
    return errorResponse(res, 400, 'Stock must be a non-negative integer');
  }

  next();
};
