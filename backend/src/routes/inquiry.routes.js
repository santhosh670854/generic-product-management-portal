import express from 'express';
import inquiryController from '../controllers/inquiry.controller.js';
import { validateInquiry } from '../validators/inquiry.validator.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.get('/', authMiddleware, inquiryController.getInquiries);
router.post('/', validateInquiry, inquiryController.createInquiry);

export default router;
