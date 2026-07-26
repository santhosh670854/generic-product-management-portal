import express from 'express';
import { getBusinessSettings } from '../controllers/businessSettingsController.js';

const router = express.Router();

router.get('/', getBusinessSettings);

export default router;
