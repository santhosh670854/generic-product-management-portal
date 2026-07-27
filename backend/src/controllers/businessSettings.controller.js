import prisma from '../config/prisma.js';
import { successResponse } from '../utils/response.js';

class BusinessSettingsController {
  async getBusinessSettings(req, res, next) {
    try {
      const settings = await prisma.businessSettings.findFirst();
      return successResponse(res, 200, 'Business settings fetched successfully', settings);
    } catch (error) {
      next(error);
    }
  }

  async updateBusinessSettings(req, res, next) {
    try {
      const settings = await prisma.businessSettings.upsert({
        where: { id: 1 },
        update: req.body,
        create: {
          id: 1,
          ...req.body,
        },
      });
      return successResponse(res, 200, 'Business settings updated successfully', settings);
    } catch (error) {
      next(error);
    }
  }
}

export default new BusinessSettingsController();
