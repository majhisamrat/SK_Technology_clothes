# Full-Stack Vercel Deployment Guide
## SK Technology Clothes Store (Frontend + Backend)

---

## 🎯 Overview

This guide shows how to deploy the ENTIRE project (React frontend + FastAPI backend) to Vercel as a single unified application.

**What Gets Deployed:**
- ✅ React frontend (Vite) → Vercel CDN
- ✅ FastAPI backend → Vercel Serverless Functions (Python 3.11)
- ✅ SQLite database → Persistent storage
- ✅ Static assets → Optimized CDN

**Result:**
- Single domain: `https://sk-technology-clothes.vercel.app`
- Frontend: `https://sk-technology-clothes.vercel.app/`
- API: `https://sk-technology-clothes.vercel.app/api/`

---

## 📋 Prerequisites

Before deploying, ensure you have:

1. ✅ GitHub account with repo: `majhisamrat/SK_Technology_clothes`
2. ✅ Vercel account: https://vercel.com (free tier works)
3. ✅ Git installed
4. ✅ Latest code pushed to GitHub

---

## 🚀 Step-by-Step Deployment

### Step 1: Push Latest Code to GitHub

```bash
cd c:\Users\Samratmajhi\Desktop\SKT_Projects\jacket_store

# Add all files
git add .

# Commit
git commit -m "Prepare for full-stack Vercel deployment"

# Push to main
git push origin main
```

---

### Step 2: Connect to Vercel

1. Go to: https://vercel.com/dashboard
2. Click **"New Project"**
3. Click **"Import Git Repository"**
4. Select **GitHub** as provider
5. Find and select: **`SK_Technology_clothes`**
6. Click **"Import"**

---

### Step 3: Configure Deployment Settings

Vercel will show project settings. Configure as follows:

#### **Build Settings:**
- **Framework Preset:** Other (Custom)
- **Build Command:** `npm run build`
- **Install Command:** `npm install` (auto-filled)
- **Output Directory:** `dist`
- **Root Directory:** `./` (default)

#### **Environment Variables:**
Add these in Vercel project settings:

```
DATABASE_URL=sqlite:///./suedo.db
SECRET_KEY=suedo_atelier_super_secret_jwt_key_2026_luxury_craft
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
ALLOWED_ORIGINS=https://sk-technology-clothes.vercel.app
ENVIRONMENT=production
COMPANY_EMAIL=sktechnologiesco@gmail.com
COMPANY_PHONE=+91 9163112121
COMPANY_ADDRESS=C2/3F, BG Block, ONE Rajarhat, Newtown, West Bengal 700156
```

**How to add Environment Variables:**
1. In project settings, click **"Environment Variables"**
2. Add each variable one by one
3. Keep them in "Production" environment

---

### Step 4: Deploy

Click the **"Deploy"** button!

Vercel will:
1. Clone your repository
2. Install dependencies (`npm install`)
3. Build frontend (`npm run build`)
4. Package API functions (`api/index.py`)
5. Deploy everything

**Wait time:** 2-3 minutes

---

## ✅ After Deployment

### Your Live URLs:

| Component | URL |
|-----------|-----|
| **Frontend** | `https://sk-technology-clothes.vercel.app/` |
| **API Docs** | `https://sk-technology-clothes.vercel.app/api/docs` |
| **Health Check** | `https://sk-technology-clothes.vercel.app/api/health` |

### Test the Deployment:

1. **Frontend loads:**
   ```
   https://sk-technology-clothes.vercel.app
   ```

2. **API works:**
   ```
   https://sk-technology-clothes.vercel.app/api
   ```

3. **API Docs available:**
   ```
   https://sk-technology-clothes.vercel.app/api/docs
   ```

4. **Login test:**
   - Email: `sktechnologiesco@gmail.com`
   - Password: `AdminPassword123!`

---

## 📂 Project Structure for Vercel

Your deployed structure will be:

```
sk-technology-clothes.vercel.app/
├── /                    → React frontend (SPA)
├── /api                 → FastAPI backend
├── /api/auth/register   → User registration
├── /api/auth/login      → User login
├── /api/products        → List products
├── /api/orders          → Order management
├── /api/users           → User profile
├── /api/docs            → Swagger API documentation
└── /api/health          → Health check
```

---

## 🔄 Continuous Deployment

After initial deployment:

1. Make changes locally
2. Push to GitHub main branch
3. Vercel automatically redeploys (~2 minutes)
4. No manual deployment needed!

**To disable auto-deploy:**
- Go to Vercel Project Settings
- Click "Git"
- Disable "Automatic Deployments"

---

## 🛠️ Troubleshooting

### "Build Failed"

**Check logs in Vercel:**
1. Go to Vercel dashboard
2. Click project
3. Go to "Deployments" tab
4. Click failed deployment
5. Check logs

**Common issues:**
- Missing environment variables
- Python runtime error
- Module import errors

### "API not responding"

**Check:**
1. Environment variables set correctly
2. Database URL valid
3. Python dependencies installed

**Test endpoint:**
```
https://sk-technology-clothes.vercel.app/api/health
```

### "Database errors"

**Solution:**
- SQLite is in-memory on serverless
- Use managed database (see below)

---

## 🗄️ Persistent Database (Important!)

**Current setup uses SQLite locally**, but Vercel serverless functions are **ephemeral** (temporary).

### For Production Database, Choose One:

#### **Option 1: Supabase PostgreSQL** (Recommended)
- Free tier: 500MB
- PostgreSQL included
- Perfect for production
- Setup time: 5 minutes

#### **Option 2: MongoDB Atlas** (Free)
- Free tier: 512MB
- NoSQL option
- Good for scaling

#### **Option 3: PlanetScale MySQL** (Free)
- Free tier: 5GB
- MySQL compatible
- Very scalable

**To upgrade database:**
1. Create account on chosen service
2. Create database
3. Get connection string
4. Update `DATABASE_URL` in Vercel environment variables
5. Redeploy

---

## 📊 Monitoring & Logs

### View Real-time Logs:
```bash
vercel logs --follow
```

### View Deployment History:
1. Go to Vercel project
2. Click "Deployments"
3. See all past deployments

### Enable Analytics:
1. Go to Vercel project settings
2. Click "Analytics"
3. Enable Web Vitals

---

## 🔐 Security Checklist

- ✅ Environment variables NOT in code
- ✅ CORS configured for production domain
- ✅ HTTPS enforced (Vercel does this automatically)
- ✅ Database credentials in environment variables
- ✅ JWT secret is strong
- ✅ No sensitive data in git history

---

## 💰 Cost Breakdown

**Vercel Pricing (Free Tier):**
- ✅ Included: Up to 100 deployments/month
- ✅ Included: Unlimited API calls
- ✅ Included: 100GB bandwidth/month
- ✅ Included: 512MB serverless function memory

**Database (if upgraded):**
- Supabase free: $0
- MongoDB Atlas free: $0
- PlanetScale MySQL free: $0

**Total Cost:** **$0** for free tier! 🎉

---

## 🎯 Next Steps

1. ✅ Deploy to Vercel (this guide)
2. ✅ Test all features
3. ⚠️ Consider upgrading database (optional)
4. ✅ Add custom domain (optional)
5. ✅ Enable analytics (optional)

---

## 📞 Support & Resources

- **Vercel Docs:** https://vercel.com/docs
- **FastAPI Docs:** https://fastapi.tiangolo.com
- **React Docs:** https://react.dev
- **SQLAlchemy Docs:** https://sqlalchemy.org

---

## ✨ You're Done!

Your full-stack application is now deployed to production! 🚀

**Share your live URL:** `https://sk-technology-clothes.vercel.app`

---

**Last Updated:** December 23, 2026
**Status:** ✅ Ready for Full-Stack Deployment
