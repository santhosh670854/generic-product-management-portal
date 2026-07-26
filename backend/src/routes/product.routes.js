import express from 'express';
import productController from '../controllers/product.controller.js';
import { validateProduct } from '../validators/product.validator.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.get('/search', productController.searchProducts);
router.get('/featured', productController.getFeaturedProducts);
router.get('/category/:slug', productController.getProductsByCategorySlug);
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', authMiddleware, validateProduct, productController.createProduct);
router.put('/:id', authMiddleware, validateProduct, productController.updateProduct);
router.delete('/:id', authMiddleware, productController.deleteProduct);

export default router;
