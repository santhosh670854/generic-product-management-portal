import { errorResponse } from '../utils/response.js';

export const validateBusinessSettings = (req, res, next) => {
  const { businessName } = req.body;

  if (!businessName || typeof businessName !== 'string' || businessName.trim() === '') {
    return errorResponse(res, 400, 'Business name is required');
  }

  next();
};
