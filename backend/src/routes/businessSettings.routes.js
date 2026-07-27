import express from 'express';
import businessSettingsController from '../controllers/businessSettings.controller.js';
import { validateBusinessSettings } from '../validators/businessSettings.validator.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.get('/', businessSettingsController.getBusinessSettings);
router.put('/', authMiddleware, validateBusinessSettings, businessSettingsController.updateBusinessSettings);

export default router;
