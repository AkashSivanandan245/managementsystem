# 🚀 Deployment Guide — Render (Free)

Platform: https://render.com
Free tier includes: 1 Web Service + 1 PostgreSQL DB + 1 Static Site

---

## STEP 0 — Prerequisites

1. Push your project to GitHub:
   - Go to https://github.com/new → create a repo
   - Run locally:
     ```
     git init
     git add .
     git commit -m "initial commit"
     git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
     git push -u origin main
     ```

---

## STEP 1 — Create PostgreSQL Database on Render

1. Go to https://render.com → Sign up / Log in
2. Click **"New +"** → **"PostgreSQL"**
3. Fill in:
   - **Name**: `students-db`
   - **Region**: Choose closest to you (e.g. Singapore for India)
   - **Plan**: Free
4. Click **"Create Database"**
5. Wait ~1 min. Then go to the DB page and copy:
   - **Internal Database URL** → for backend (same network)
   - **External Database URL** → for testing locally

> ⚠️ Save both URLs — you'll need them next.

---

## STEP 2 — Deploy Backend (Web Service)

1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repo
3. Fill in:
   - **Name**: `students-backend`
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
4. Scroll down to **"Environment Variables"** → click "Add Environment Variable":

   | Key | Value |
   |-----|-------|
   | `DATABASE_URL` | ← Paste the **Internal Database URL** from Step 1 |
   | `NODE_ENV` | `production` |
   | `PORT` | `5000` |

5. Click **"Create Web Service"**
6. Wait for deploy (~2-3 min). You'll get a URL like:
   `https://students-backend.onrender.com`

> ✅ Test it: open `https://students-backend.onrender.com/api/students` in browser — should return `[]`

---

## STEP 3 — Deploy Frontend (Static Site)

1. Click **"New +"** → **"Static Site"**
2. Connect same GitHub repo
3. Fill in:
   - **Name**: `students-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`
4. Scroll down to **"Environment Variables"** → Add:

   | Key | Value |
   |-----|-------|
   | `REACT_APP_API_URL` | ← Paste your backend URL from Step 2 (e.g. `https://students-backend.onrender.com`) |

5. Click **"Create Static Site"**
6. Wait ~3-4 min. You'll get a URL like:
   `https://students-frontend.onrender.com`

> ✅ Open it — your app is live!

---

## Summary of Values You Need

| Where | Variable | Where to get it |
|-------|----------|-----------------|
| Backend env | `DATABASE_URL` | Render PostgreSQL → Internal URL |
| Frontend env | `REACT_APP_API_URL` | Render Backend Web Service URL |

---

## ⚠️ Free Tier Notes

- Backend **sleeps after 15 min** of inactivity → first request after sleep takes ~30 sec
- PostgreSQL free DB **expires after 30 days** → recreate and update DATABASE_URL
- Static site has no sleep issues

---

## Local Dev with PostgreSQL (Optional)

Install PostgreSQL locally, then:
```bash
createdb students_db
```

Set in `backend/.env`:
```
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/students_db
NODE_ENV=development
PORT=5000
```

Set in `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000
```
