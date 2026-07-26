import { errorResponse } from '../utils/response.js';

export const validateCategory = (req, res, next) => {
  const { name, slug } = req.body;

  if (!name || typeof name !== 'string' || name.trim() === '') {
    return errorResponse(res, 400, 'Category name is required');
  }

  if (!slug || typeof slug !== 'string' || slug.trim() === '') {
    return errorResponse(res, 400, 'Category slug is required');
  }

  next();
};
