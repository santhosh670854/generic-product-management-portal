import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://postgres:skvr143sv@localhost:5432/generic-product-management-portal?schema=public',
  jwtSecret: process.env.JWT_SECRET || 'generic-product-management-portal-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
};
