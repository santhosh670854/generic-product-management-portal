import authService from '../services/auth.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

class AuthController {
  async login(req, res, next) {
    try {
      const { email, password, admin } = req.body;

      if (!email || !password) {
        return errorResponse(res, 400, 'Email and password are required');
      }

      const result = await authService.login(email, password, admin);
      return successResponse(res, 200, 'Login successful', result);
    } catch (error) {
      next(error);
    }
  }

  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);
      return successResponse(res, 201, 'Registration successful', result);
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req, res, next) {
    try {
      const profile = await authService.getProfile(req.user.sub);

      if (!profile) {
        return errorResponse(res, 404, 'User not found');
      }

      return successResponse(res, 200, 'Profile fetched successfully', profile);
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();
