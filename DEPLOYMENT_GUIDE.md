# 🚀 Full Stack Deployment Guide

## 📦 Files Ready for Deployment

### Frontend:
- ✅ **Location:** `Frontend/dist/`
- ✅ **Status:** Production build complete

### Backend:
- ✅ **Location:** `Backend/target/assignment-0.0.1-SNAPSHOT.jar`
- ✅ **Status:** JAR file ready
- ✅ **Config:** Railway deployment files added

---

## 🎯 Deployment Steps (Railway - Recommended)

### Step 1: Setup Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Verify your email

### Step 2: Deploy Backend + Database

1. **Create New Project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository (or upload manually)

2. **Add PostgreSQL:**
   - In project dashboard, click "+ New"
   - Select "Database" → "PostgreSQL"
   - Database will be auto-created

3. **Configure Backend Service:**
   - Click "+ New" → "GitHub Repo" or "Empty Service"
   - Point to `Backend` folder
   - Railway will auto-detect and build

4. **Add Environment Variables:**
   ```
   SPRING_DATASOURCE_URL=<Railway will provide this>
   SPRING_DATASOURCE_USERNAME=<Auto-provided>
   SPRING_DATASOURCE_PASSWORD=<Auto-provided>
   JWT_SECRET=your-secret-key-change-this
   GROQ_API_KEY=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
   ML_API_URL=http://localhost:5000/api/ml/detect
   ```

   Railway automatically provides `DATABASE_URL` - just connect it!

5. **Connect Database:**
   - Railway auto-links PostgreSQL
   - No manual configuration needed!

### Step 3: Deploy Frontend

**Option A: Deploy on Railway (Same Project)**
1. Add new service in same project
2. Point to `Frontend` folder
3. Build command: `npm run build`
4. Start command: `npx serve -s dist -p $PORT`

**Option B: Deploy on Vercel (Better for static sites)**
1. Go to [vercel.com](https://vercel.com)
2. Import your repository
3. Set root directory to `Frontend`
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy!

### Step 4: Update Frontend API URL

After backend is deployed, update frontend API URL:
1. Get your backend Railway URL (e.g., `https://your-app.railway.app`)
2. Update frontend API calls to use this URL
3. Redeploy frontend

---

## 🔧 Alternative: Render.com Deployment

### Backend (Render):
1. Go to [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub repo
4. Settings:
   - **Build Command:** `./mvnw clean package -DskipTests`
   - **Start Command:** `java -jar target/assignment-0.0.1-SNAPSHOT.jar`
   - **Environment:** Java 17

### Database (Render):
1. New → PostgreSQL
2. Free tier (90 days)
3. Copy connection details
4. Add to backend environment variables

### Frontend (Render):
1. New → Static Site
2. Build: `npm run build`
3. Publish: `dist`

---

## 📝 Environment Variables Needed

### Backend (.env or Railway/Render settings):
```properties
# Database (Railway provides automatically)
SPRING_DATASOURCE_URL=jdbc:postgresql://...
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=...

# JWT Secret
JWT_SECRET=your-super-secret-key-change-in-production

# AI API Keys
GROQ_API_KEY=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

# ML API (if separate service)
ML_API_URL=http://localhost:5000/api/ml/detect

# CORS (update after deployment)
CORS_ALLOWED_ORIGINS=https://your-frontend-url.vercel.app
```

---

## ✅ Post-Deployment Checklist

- [ ] Backend is running (check Railway/Render logs)
- [ ] Database is connected and tables created
- [ ] Frontend is deployed
- [ ] Frontend can call backend API
- [ ] WebSocket connections working
- [ ] Test login/signup
- [ ] Test chat functionality
- [ ] Test notifications

---

## 🐛 Troubleshooting

### Backend not starting?
- Check logs in Railway/Render dashboard
- Verify Java 17 is being used
- Ensure database connection is correct

### Frontend can't connect to backend?
- Update API URL in frontend code
- Check CORS settings in backend
- Verify backend is publicly accessible

### Database connection errors?
- Railway auto-connects - just link the database service
- Render: Copy exact connection string from PostgreSQL service
- Check username/password are correct

---

## 🎉 You're Done!

Your full stack app is now live on the internet!

**Share these URLs:**
- Frontend: `https://your-app.vercel.app` or `https://your-app.railway.app`
- Backend API: `https://your-backend.railway.app`

---

## 📞 Need Help?

- Railway Docs: https://docs.railway.app
- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
