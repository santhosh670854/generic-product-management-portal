import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma.js';
import { env } from '../config/env.js';

class AuthService {
  validateRegistrationPayload(payload) {
    const name = (payload?.name || '').trim();
    const email = (payload?.email || '').trim().toLowerCase();
    const password = payload?.password || '';

    if (!name || !email || !password) {
      const error = new Error('Name, email and password are required');
      error.statusCode = 400;
      throw error;
    }

    if (password.length < 8) {
      const error = new Error('Password must be at least 8 characters long');
      error.statusCode = 400;
      throw error;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const error = new Error('Please provide a valid email address');
      error.statusCode = 400;
      throw error;
    }

    return { name, email, password };
  }

  async hashPassword(password) {
    return bcrypt.hash(password, 10);
  }

  async comparePassword(password, hash) {
    return bcrypt.compare(password, hash);
  }

  async login(emailOrPayload, password, admin = false) {
    const normalizedInput = typeof emailOrPayload === 'string'
      ? { email: emailOrPayload, password }
      : emailOrPayload;

    const email = (normalizedInput?.email || '').trim().toLowerCase();
    const passwordValue = normalizedInput?.password || password;
    const isAdminRequest = Boolean(admin || normalizedInput?.admin);

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      const error = new Error('Invalid credentials');
      error.statusCode = 401;
      throw error;
    }

    const passwordValid = await this.comparePassword(passwordValue, user.password);

    if (!passwordValid) {
      const error = new Error('Invalid credentials');
      error.statusCode = 401;
      throw error;
    }

    if (isAdminRequest && user.role !== 'ADMIN') {
      const error = new Error('Only admins can access this portal');
      error.statusCode = 403;
      throw error;
    }

    const token = jwt.sign(
      { sub: user.id, email: user.email, role: user.role },
      env.jwtSecret,
      { expiresIn: env.jwtExpiresIn }
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    };
  }

  async register(payload) {
    const normalizedPayload = this.validateRegistrationPayload(payload);

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedPayload.email },
    });

    if (existingUser) {
      const error = new Error('A user with this email already exists');
      error.statusCode = 409;
      throw error;
    }

    const hashedPassword = await this.hashPassword(normalizedPayload.password);

    const user = await prisma.user.create({
      data: {
        name: normalizedPayload.name,
        email: normalizedPayload.email,
        password: hashedPassword,
        role: 'ADMIN',
      },
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }

  async getProfile(userId) {
    return prisma.user.findUnique({
      where: { id: Number(userId) },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }
}

export default new AuthService();
