import prisma from '../config/prisma.js';
import { successResponse, errorResponse } from '../utils/response.js';

class InquiryController {
  async createInquiry(req, res, next) {
    try {
      const inquiry = await prisma.inquiry.create({ data: req.body });
      return successResponse(res, 201, 'Inquiry created successfully', inquiry);
    } catch (error) {
      next(error);
    }
  }

  async getInquiries(req, res, next) {
    try {
      const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } });
      return successResponse(res, 200, 'Inquiries fetched successfully', inquiries);
    } catch (error) {
      next(error);
    }
  }
}

export default new InquiryController();
