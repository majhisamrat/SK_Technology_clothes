# ⚡ Quick Start - Deploy to Vercel in 5 Minutes

## 🚀 TL;DR - Just Do This:

### 1️⃣ Push to GitHub (Already Done ✓)
Your code is already on GitHub: `majhisamrat/SK_Technology_clothes`

### 2️⃣ Go to Vercel
https://vercel.com/dashboard

### 3️⃣ Click "New Project"
![new-project](https://i.imgur.com/fake.png)

### 4️⃣ Import from GitHub
- Click "Import Git Repository"
- Select: **SK_Technology_clothes**
- Click "Import"

### 5️⃣ Add Environment Variables
In Vercel, go to **Settings → Environment Variables** and add:

```
DATABASE_URL = sqlite:///./suedo.db
SECRET_KEY = suedo_atelier_super_secret_jwt_key_2026_luxury_craft
ALGORITHM = HS256
ACCESS_TOKEN_EXPIRE_MINUTES = 1440
ALLOWED_ORIGINS = https://sk-technology-clothes.vercel.app
ENVIRONMENT = production
COMPANY_EMAIL = sktechnologiesco@gmail.com
COMPANY_PHONE = +91 9163112121
COMPANY_ADDRESS = C2/3F, BG Block, ONE Rajarhat, Newtown, West Bengal 700156
```

### 6️⃣ Click Deploy
Done! ✨

---

## ⏱️ Timeline

| Step | Time |
|------|------|
| Connect GitHub | 10 seconds |
| Configure settings | 1 minute |
| Add env variables | 1 minute |
| Deploy | 2-3 minutes |
| **TOTAL** | **~5 minutes** |

---

## 🔗 Your Live URLs After Deployment

```
Frontend:    https://sk-technology-clothes.vercel.app
API:         https://sk-technology-clothes.vercel.app/api
API Docs:    https://sk-technology-clothes.vercel.app/api/docs
Health:      https://sk-technology-clothes.vercel.app/api/health
```

---

## ✅ Test After Deployment

1. Visit: https://sk-technology-clothes.vercel.app
2. See SK Technology logo ✓
3. See contact info in footer ✓
4. API Docs work: /api/docs ✓

---

## 📚 For More Details

- **Full deployment guide:** See `FULL_STACK_VERCEL_DEPLOYMENT.md`
- **Troubleshooting:** See `VERCEL_DEPLOYMENT_GUIDE.md`
- **Local setup:** See `LOCAL_SETUP.md`

---

## ⚠️ Important Notes

### Database
- Uses SQLite locally
- Vercel serverless functions are **ephemeral** (temporary)
- For production, upgrade to PostgreSQL/MySQL (see full guide)

### Automatic Redeploy
- Push to `main` branch = auto redeploy
- Takes 2-3 minutes
- No manual action needed

### Custom Domain (Optional)
- Add in Vercel project settings
- Update DNS records
- Takes ~5 minutes to activate

---

## 🎯 That's It!

Your full-stack application is now live on Vercel! 🚀

Need help? Check the detailed deployment guides above.
