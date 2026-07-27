import { errorResponse } from '../utils/response.js';

export const validateInquiry = (req, res, next) => {
  const { customerName, phone, message, productId } = req.body;

  if (!customerName || typeof customerName !== 'string' || customerName.trim() === '') {
    return errorResponse(res, 400, 'Customer name is required');
  }

  if (!phone || typeof phone !== 'string' || phone.trim() === '') {
    return errorResponse(res, 400, 'Phone is required');
  }

  if (!message || typeof message !== 'string' || message.trim() === '') {
    return errorResponse(res, 400, 'Message is required');
  }

  if (!productId || Number.isNaN(Number(productId))) {
    return errorResponse(res, 400, 'Valid productId is required');
  }

  next();
};
