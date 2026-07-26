# PostgreSQL setup for this project

## Installed location
- PostgreSQL is installed at: C:\Program Files\PostgreSQL\18\
- Verified binaries found:
  - C:\Program Files\PostgreSQL\18\bin\psql.exe
  - C:\Program Files\PostgreSQL\18\bin\postgres.exe
  - C:\Program Files\PostgreSQL\18\bin\pg_ctl.exe

## Current status
- The PostgreSQL installation files are present.
- A Windows service for PostgreSQL was not detected yet, so the server may need to be started manually.

## Manual next steps
1. Start PostgreSQL locally.
2. Create a database named `generic_product_management`.
3. Rename `.env.example` to `.env` and update the `DATABASE_URL` value.
4. Continue with Prisma migrations once the database is ready.

Expected database name: `generic-product-management-portal`
