import { successResponse } from '../utils/response.js';

export const getHealth = (req, res) => {
  return successResponse(res, 200, 'Backend is running successfully');
};
