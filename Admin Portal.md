Final Admin Portal Structure (MVP)
Admin Login
     │
     ▼
Dashboard
     │
     ▼
Products
     │
     ▼
Gallery
     │
     ▼
Reviews
     │
     ▼
Activity
     │
     ▼
Settings
     │
     ▼
Profile

Total Pages

Login
Dashboard
Products
Gallery
Reviews
Activity
Settings
Profile
1. Admin Login
Purpose

Only the admin can access the dashboard.

Fields
Email
Password
Login Button
Features
Password hidden
Show/Hide password
Remember Login (optional)
2. Dashboard

The dashboard is only an overview, not a management page.

Customer Inquiry Table

Since customers don't place orders directly, this table represents customer inquiries.

| Customer | Product | Contact | Date | Status |

Example

| Dharani | Resin Keychain | WhatsApp | 29 Jul | New |
| Priya | Bouquet | Instagram | 29 Jul | Contacted |

Status
New
Contacted
Completed
Dashboard Summary

Show only useful information.

Total Products

Active Products

Archived Products

Featured Products

Gallery Images

Customer Reviews
Product Summary

Small table

| Product | Category | Status |

Example

Resin Keychain

Bouquet

Crochet Flower

Scrunchies

No edit buttons here.

Only overview.

3. Products ⭐

This is the heart of the portal.

Product Table

Columns

| Image | Product | Category | Price | Status | Featured | Actions |

Actions

View
Edit
Archive
Search

Search by

Product Name
Category
Filter

Filter by

Category
Featured
Draft
Published
Archived
Add Product
Product Information
Product Name

Category

Description

Price
Product Media
Choose Image

Choose Video

Select From Gallery

No upload here.

Everything comes from Gallery.

Product Details
Customization Available

Preparation Time

Status

Featured Product
Status
Draft

Published

Archived

Out of Stock
Buttons
Save Draft

Publish

Update

Archive
Categories

No separate page.

Inside Product form

Category

▼ Resin

▼ Crochet

▼ Bouquet

▼ Return Gift

▼ Scrunchies

▼ Girl Accessories

+ Add Category

Admin can create a new category without leaving the Products page.

4. Gallery

All images and videos are stored here.

Nothing gets uploaded directly to products.

Gallery Grid

Each item shows

Image

Title

Type

Used In

Example

Resin1.jpg

Product Image

Used by

3 Products
Upload
Upload Image

Upload Video

Preview

Delete
Select Media

When editing a product

Choose From Gallery

instead of uploading again.

5. Reviews

Manage customer reviews.

Review Table

| Customer | Product | Rating | Review | Status |

Example

| Priya | Resin Keychain | ⭐⭐⭐⭐⭐ | Beautiful work | Approved |

Actions
Approve

Hide

Delete
Review Details

Shows

Customer Name

Product

Rating

Review Message

Review Date
6. Activity ⭐

This is one of the best additions.

Every important change is recorded.

Activity Table

| User | Action | Module | Item | Date | Time |

Example

Santhosh

Edited

Product

Resin Keychain

29 Jul

9:30 PM

Another example

Owner

Added

Product

Crochet Bouquet

29 Jul

8:10 PM
Activity Types
Added Product

Edited Product

Archived Product

Uploaded Image

Deleted Image

Approved Review

Updated Settings

Logged In
Filters
Today

Yesterday

This Week

Products

Gallery

Reviews
7. Settings

Instead of a Business page, keep one simple Settings page.

Business
Business Name

Logo

About Us
Contact
WhatsApp Number

Instagram

YouTube
Homepage
Homepage Banner

Featured Section Title

Announcement
Delivery
Delivery Area

Delivery Charges

Preparation Time
Payment
UPI

Google Pay

PhonePe
8. Profile

Only admin information.

Information
Profile Picture

Name

Email
Security
Change Password

Logout
Sidebar
🏠 Dashboard

📦 Products

🖼 Gallery

⭐ Reviews

📜 Activity

⚙ Settings

👤 Profile

🚪 Logout
Complete Admin Workflow
Login
   │
   ▼
Dashboard
   │
   ├── View Customer Inquiries
   ├── View Product Overview
   │
   ▼
Products
   │
   ├── Add Product
   ├── Edit Product
   ├── Save Draft
   ├── Publish
   ├── Archive
   └── Manage Categories
   │
   ▼
Gallery
   │
   ├── Upload Images
   ├── Upload Videos
   ├── Organize Media
   └── Select Media for Products
   │
   ▼
Reviews
   │
   ├── View Reviews
   ├── Approve
   ├── Hide
   └── Delete
   │
   ▼
Activity
   │
   ├── View Changes
   ├── Filter by Module
   └── Track Who Edited What
   │
   ▼
Settings
   │
   ├── Business Details
   ├── Contact Information
   ├── Homepage Content
   ├── Delivery Information
   └── Payment Methods
   │
   ▼
Profile