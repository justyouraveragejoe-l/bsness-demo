# B’s_ness Fashion E-Commerce

Luxury-minded full-stack starter for a Sierra Leone fashion brand.

## What is inside
- React + Vite frontend
- Node + Express backend
- PostgreSQL schema via Prisma
- GSAP + Lenis motion
- Cart drawer, checkout flow, admin login, product CRUD scaffolding
- Nodemailer order notifications
- Cloudinary-ready image workflow
- SEO-friendly pages and mobile-first layout

## Brand direction
The UI is built around:
- pearl backgrounds
- elegant pink accents
- soft greys
- spacious editorial composition
- restrained motion

## Quick start

### 1) Install dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2) Configure environment
Copy the root `.env.example` values into backend/frontend env files.

### 3) Database
Use PostgreSQL and run the Prisma migration:
```bash
cd backend
npx prisma migrate dev --name init
npx prisma db seed
```

### 4) Run locally
```bash
# terminal 1
cd backend && npm run dev

# terminal 2
cd frontend && npm run dev
```

## Notes for future AI sessions
- Product images live in `frontend/src/data/seedProducts.js` and the admin dashboard supports image URL fields.
- Brand colors live in `frontend/src/styles/theme.css`.
- Merchant numbers are stored in the `payment_settings` table and can be edited from admin.
- Checkout submits one order and sends a notification email to the owner.
- The frontend reads backend data through `frontend/src/lib/api.js`.
- Replace placeholder product art inside `frontend/public/placeholders/`.

## Deployment outline
- Frontend: Vercel, Netlify, or Cloudflare Pages
- Backend: Render, Railway, Fly.io, or a VPS
- Database: managed PostgreSQL
- Images: Cloudinary
- Email: SMTP credentialed inbox

## Folder map
See the generated folder structure in the repository.
