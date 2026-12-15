# Deployment Guide

## Deploy Backend on Railway

1. Go to [railway.app](https://railway.app) and sign up with GitHub
2. Click "New Project" → "Deploy from GitHub repo"
3. Select this repository
4. Add MySQL database:
   - Click "+ New" → "Database" → "Add MySQL"
5. Set environment variables in backend service:
   - `DB_HOST` - (auto-filled from MySQL service)
   - `DB_USER` - (auto-filled from MySQL service)
   - `DB_PASSWORD` - (auto-filled from MySQL service)
   - `DB_NAME` - student_management
6. Railway will auto-deploy. Copy your backend URL (e.g., `https://xyz.railway.app`)

## Deploy Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click "New Project" → Select this repository
3. Configure:
   - Root Directory: `frontend`
   - Framework Preset: Create React App
   - Add Environment Variable:
     - `REACT_APP_API_URL` = your Railway backend URL
4. Click "Deploy"
5. Your live link will be: `https://your-project.vercel.app`

## Alternative: Deploy Both on Render

1. Go to [render.com](https://render.com)
2. Create MySQL database first
3. Create Web Service for backend (Node.js)
4. Create Static Site for frontend (React)
5. Set environment variables accordingly

Your app will be live!
