import express from 'express';
import categoryController from '../controllers/category.controller.js';
import { validateCategory } from '../validators/category.validator.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);
router.post('/', authMiddleware, validateCategory, categoryController.createCategory);
router.put('/:id', authMiddleware, validateCategory, categoryController.updateCategory);
router.delete('/:id', authMiddleware, categoryController.deleteCategory);

export default router;
