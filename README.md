# AgroPulse - Smart Crop Management System

AgroPulse is a production-ready MERN smart crop management system with a React/Tailwind SaaS dashboard and an Express/MongoDB backend. The original frontend visual design is preserved while the app now supports authentication, role-based dashboards, crop management, disease reports, weather service structure, analytics, marketplace data, profile settings, and admin management.

## Project Structure

```txt
AgroPulse/
  client/   React, Tailwind CSS, Recharts, Framer Motion
  server/   Node.js, Express, MongoDB, Mongoose, JWT, Multer, Cloudinary
```

## Frontend Setup

```bash
cd client
npm install
npm run dev
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Backend Setup

```bash
cd server
npm install
npm run dev
```

Create `server/.env` from `server/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/agropulse
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
OPENWEATHER_API_KEY=
CLOUDINARY_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
ADMIN_NAME=Rachit Dwivedi
ADMIN_EMAIL=rachitdwivedi05@gmail.com
ADMIN_PHONE=+91 7518141142
ADMIN_PASSWORD=ChangeMe123!
```

Seed the admin account:

```bash
cd server
npm run seed:admin
```

## Root Commands

```bash
npm run install:all
npm run dev
npm run build
```

## API Documentation

Authentication:

```txt
POST /api/auth/register
POST /api/auth/login
POST /api/auth/admin-login
POST /api/auth/logout
GET  /api/auth/profile
PUT  /api/auth/profile
```

Crops:

```txt
GET    /api/crops?search=&status=&page=1&limit=9
GET    /api/crops/:id
POST   /api/crops
PUT    /api/crops/:id
DELETE /api/crops/:id
```

Disease Detection:

```txt
POST /api/disease/upload
GET  /api/disease/history
```

Analytics, Weather, Marketplace, Admin:

```txt
GET    /api/weather
GET    /api/analytics
GET    /api/marketplace
POST   /api/marketplace
GET    /api/admin/users
DELETE /api/admin/user/:id
GET    /api/admin/analytics
```

## Deployment

Frontend on Vercel:

```txt
Root directory: client
Build command: npm run build
Output directory: dist
Environment: VITE_API_URL=https://your-render-api.onrender.com/api
```

Backend on Render:

```txt
Root directory: server
Build command: npm install
Start command: npm start
Environment: MONGO_URI, JWT_SECRET, CLIENT_URL, Cloudinary keys
```

Database:

Use MongoDB Atlas and set `MONGO_URI` in Render.

## Notes

The UI keeps the existing layouts, responsiveness, animations, transitions, cards, charts, and visual styling. API calls include graceful mock fallbacks where appropriate so the frontend remains inspectable before MongoDB and Cloudinary credentials are configured.
