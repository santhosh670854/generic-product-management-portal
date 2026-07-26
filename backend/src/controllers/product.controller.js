import productService from '../services/product.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

class ProductController {
  async getAllProducts(req, res, next) {
    try {
      const result = await productService.getAllProducts(req.query);
      return successResponse(res, 200, 'Products fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async getProductById(req, res, next) {
    try {
      const product = await productService.getProductById(req.params.id);

      if (!product) {
        return errorResponse(res, 404, 'Product not found');
      }

      return successResponse(res, 200, 'Product fetched successfully', product);
    } catch (error) {
      next(error);
    }
  }

  async getProductsByCategorySlug(req, res, next) {
    try {
      const products = await productService.getProductsByCategorySlug(req.params.slug);
      return successResponse(res, 200, 'Products fetched successfully', products);
    } catch (error) {
      next(error);
    }
  }

  async getFeaturedProducts(req, res, next) {
    try {
      const products = await productService.getFeaturedProducts();
      return successResponse(res, 200, 'Featured products fetched successfully', products);
    } catch (error) {
      next(error);
    }
  }

  async searchProducts(req, res, next) {
    try {
      const query = req.query.q || req.query.search || '';

      if (!query.trim()) {
        return errorResponse(res, 400, 'Search query is required');
      }

      const products = await productService.searchProducts(query);
      return successResponse(res, 200, 'Products search completed', products);
    } catch (error) {
      next(error);
    }
  }

  async createProduct(req, res, next) {
    try {
      const product = await productService.createProduct(req.body);
      return successResponse(res, 201, 'Product created successfully', product);
    } catch (error) {
      next(error);
    }
  }

  async updateProduct(req, res, next) {
    try {
      const product = await productService.updateProduct(req.params.id, req.body);
      return successResponse(res, 200, 'Product updated successfully', product);
    } catch (error) {
      if (error.code === 'P2025') {
        return errorResponse(res, 404, 'Product not found');
      }
      next(error);
    }
  }

  async deleteProduct(req, res, next) {
    try {
      await productService.deleteProduct(req.params.id);
      return successResponse(res, 200, 'Product deleted successfully');
    } catch (error) {
      if (error.code === 'P2025') {
        return errorResponse(res, 404, 'Product not found');
      }
      next(error);
    }
  }
}

export default new ProductController();
