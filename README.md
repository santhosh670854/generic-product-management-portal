# generic-product-management-portal

A full-stack product management portal built with React, Node.js, Express, and PostgreSQL.

## Project Overview

The Generic Product Management Portal is a full-stack web application for managing products, categories, inquiries, and business settings for a small business.

## Current Status

### ✅ Completed so far
- PostgreSQL installed and configured locally
- Prisma set up and connected to PostgreSQL
- Prisma schema created for:
  - User
  - Category
  - Product
  - ProductImage
  - Inquiry
  - BusinessSettings
- Initial Prisma migration applied successfully
- Sample data seeded into the database
- Express backend structure created inside the backend folder
- Starter API routes added for products, categories, inquiries, and business settings
- Backend server verified and running locally on port 5000

### 🔧 Tech Stack
- Frontend: React / Vite (planned)
- Backend: Express.js
- Database: PostgreSQL
- ORM: Prisma

## Backend Structure

The backend folder now contains:
- src/app.js
- src/server.js
- src/routes/
- src/controllers/
- src/prisma/
- src/utils/
- src/middleware/
- src/services/

## Database Setup

- Database name: generic-product-management-portal
- Prisma connection configured in the project environment file
- Initial schema and sample records are in place

## How to Run

### Backend
```bash
cd backend
npm install
node src/server.js
```

### Prisma
```bash
npx prisma validate
npx prisma migrate dev --name <migration_name>
npx prisma studio
```

## Next Steps

- Add full CRUD APIs for products and categories
- Add authentication for admin users
- Connect the frontend to the backend APIs
- Add validation and error handling middleware
- Prepare deployment

## Version

**Version:** 0.2.0 (Database + Backend Starter)

## Author

**Developer:** Santhosh

Project under development 🚀



