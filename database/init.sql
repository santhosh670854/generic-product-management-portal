-- Run this after PostgreSQL is running.
-- Example:
-- psql -U postgres -d postgres -f database/init.sql

DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'app_user') THEN
    CREATE ROLE app_user WITH LOGIN PASSWORD 'app_password';
  END IF;
END
$$;

SELECT 'CREATE DATABASE "generic-product-management-portal" OWNER app_user'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'generic-product-management-portal')\gexec
