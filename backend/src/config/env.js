import dotenv from 'dotenv';

dotenv.config();

const jwtSecret = process.env.JWT_SECRET || (process.env.NODE_ENV === 'development' ? 'dev-secret-123' : undefined);

if (!jwtSecret) {
  throw new Error('JWT_SECRET must be defined in the environment variables');
}

export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://postgres:skvr143sv@localhost:5432/generic-product-management-portal?schema=public',
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
};
