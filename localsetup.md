# Local Setup Guide

This document helps you run the project locally after cloning.

## Project Structure

- `Backend/` = Express + MongoDB API
- `Frontend/` = React + Vite app

## Prerequisites

Install the following first:

1. Node.js (recommended: v20+; v22 is currently being used in this repo)
2. npm (comes with Node.js)
3. MongoDB Community Server (local)
4. Git

## 1) Clone Repository

```bash
git clone <your-repo-url>
cd jobportal
```

## 2) Install Dependencies

Install backend and frontend dependencies separately.

```bash
cd Backend
npm install

cd ../Frontend
npm install
```

## 3) Backend Environment Variables

Create a file at `Backend/.env`.

Suggested minimum:

```env
JWT_SECRET=replace_with_a_long_random_secret
BCRYPT_SALT_ROUNDS=10
SEED_USER_PASSWORD=Welcome@123
```

Notes:

- Current DB connection in `Backend/Database/database.js` is hardcoded to:
  - `mongodb://127.0.0.1:27017/JobPortal`
- If you want to use a custom DB URL, update that file (or refactor to use `MONGO_URL`).

## 4) Start MongoDB

Make sure MongoDB is running locally before backend start.

## 5) Run Backend

Open terminal 1:

```bash
cd Backend
npm start
```

Expected logs include:

- `server started [...]`
- `Database connected`

## 6) Run Frontend

Open terminal 2:

```bash
cd Frontend
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## 7) Seed Data (Optional)

If you want demo data:

```bash
cd Backend
npm run seed
```

This resets and seeds database collections used by the app.

Append mode (no delete):

```bash
npm run seed:append
```

### Seed Login Credentials

The seed script uses password from `SEED_USER_PASSWORD`.
If not set, it defaults to `Welcome@123`.

Seeded candidate accounts:

- `aarav.sharma.hr@gmail.com`
- `meera.nair.data@gmail.com`
- `ravi.verma.ops@gmail.com`
- `kavya.iyer.design@gmail.com`

Seeded employer accounts:

- `hr.techmahima@gmail.com`
- `talent.nayidisha@gmail.com`
- `careers.utsavlabs@gmail.com`

## 8) Authentication Flow (Current)

This project now uses email + password login.

- Register endpoint: `POST /register`
- Login endpoint: `POST /login`
- Token validation endpoint: `POST /auth`

Important:

- Email validation currently allows Gmail format only (`...@gmail.com`).

## Troubleshooting

### A) `npm start` fails at repo root

Run commands inside each folder:

- Backend: `cd Backend && npm start`
- Frontend: `cd Frontend && npm run dev`

### B) `EADDRINUSE: address already in use :::8080`

Another process is using backend port 8080.

Windows fix:

```powershell
taskkill /F /IM node.exe
```

Then start backend again.

### C) Backend starts but frontend cannot call API

Check:

1. Backend is running on `http://localhost:8080`
2. Frontend is running on Vite port (usually 5173)
3. No firewall/proxy is blocking local calls

### D) MongoDB connection issue

Ensure MongoDB service is running and accessible at:

- `mongodb://127.0.0.1:27017/JobPortal`

### E) Clean install if dependencies are corrupted

From each app folder (`Backend` and `Frontend`):

```bash
rm -rf node_modules package-lock.json
npm install
```

(Use PowerShell equivalent if needed on Windows.)

## Recommended First Run Order

1. Start MongoDB
2. Install backend/frontend dependencies
3. Create `Backend/.env`
4. Run `npm run seed` in `Backend` (optional but recommended)
5. Start backend
6. Start frontend
7. Login with seeded credentials
