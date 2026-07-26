import categoryService from '../services/category.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

class CategoryController {
  async getAllCategories(req, res, next) {
    try {
      const categories = await categoryService.getAllCategories();
      return successResponse(res, 200, 'Categories fetched successfully', categories);
    } catch (error) {
      next(error);
    }
  }

  async getCategoryById(req, res, next) {
    try {
      const category = await categoryService.getCategoryById(req.params.id);

      if (!category) {
        return errorResponse(res, 404, 'Category not found');
      }

      return successResponse(res, 200, 'Category fetched successfully', category);
    } catch (error) {
      next(error);
    }
  }

  async createCategory(req, res, next) {
    try {
      const category = await categoryService.createCategory(req.body);
      return successResponse(res, 201, 'Category created successfully', category);
    } catch (error) {
      next(error);
    }
  }

  async updateCategory(req, res, next) {
    try {
      const category = await categoryService.updateCategory(req.params.id, req.body);
      return successResponse(res, 200, 'Category updated successfully', category);
    } catch (error) {
      if (error.code === 'P2025') {
        return errorResponse(res, 404, 'Category not found');
      }
      next(error);
    }
  }

  async deleteCategory(req, res, next) {
    try {
      await categoryService.deleteCategory(req.params.id);
      return successResponse(res, 200, 'Category deleted successfully');
    } catch (error) {
      if (error.code === 'P2025') {
        return errorResponse(res, 404, 'Category not found');
      }
      next(error);
    }
  }
}

export default new CategoryController();
