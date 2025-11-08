# Music Band Auth System - MERN (Prince Jericho Band Auth System)

This archive contains a ready-to-run MERN stack project with:
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React + Bootstrap
- Auth: JWT + bcrypt
- Theme: Music band (dark Bootstrap)

## Contents
- backend/  -> Express API
- frontend/ -> React app (Bootstrap)

## Pre-configured
MongoDB connection string is pre-filled in `backend/.env` (the Atlas URI you provided).
Admin seed script is available at `backend/seedAdmin.js` (creates admin/admin123).

## How to run (locally)

1. Open two terminals.

### Backend
```bash
cd backend
npm install
# create admin in DB (optional)
node seedAdmin.js
npm run dev   # or `npm start`
```

### Frontend
```bash
cd frontend
npm install
npm start
```

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Admin default credentials
username: admin
email: admin@musicband.com
password: admin123

## Notes
- The frontend is a minimal React app using react-scripts. If you prefer Vite, you can convert it.
- Protect your JWT secret before deploying. Replace `JWT_SECRET` in backend/.env.
- For production, set `CORS_ORIGIN` appropriately.

Enjoy! 🎸
