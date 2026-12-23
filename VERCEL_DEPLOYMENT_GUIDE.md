# Vercel Deployment Guide - SK Technology Clothes Store

## 🚀 Quick Start: Deploy to Vercel

Your project is ready to deploy! Follow these steps to get it live on Vercel.

---

## **Option 1: Deploy with Vercel CLI (Recommended)**

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Authenticate with Vercel
```bash
vercel login
```
This opens your browser to authenticate with your Vercel account.

### Step 3: Deploy
```bash
cd c:\Users\Samratmajhi\Desktop\SKT_Projects\jacket_store
vercel
```

### Step 4: Answer Configuration Prompts
- **Project name:** `SK_Technology_clothes` (or your preferred name)
- **Framework:** Vite (auto-detected)
- **Build command:** `npm run build` (auto-detected)
- **Output directory:** `dist` (auto-detected)
- **Include source files:** No

Your project will be live in seconds! ✨

---

## **Option 2: Deploy from GitHub (Recommended for Continuous Deployment)**

### Step 1: Connect to Vercel
1. Go to https://vercel.com
2. Click **"New Project"**
3. Select **"Import Git Repository"**
4. Choose **GitHub** and select: `majhisamrat/SK_Technology_clothes`
5. Click **"Import"**

### Step 2: Configure Project Settings
- **Project Name:** `sk-technology-clothes` (auto-filled)
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Install Command:** `npm install`
- **Output Directory:** `dist`
- **Root Directory:** `./` (default)

### Step 3: Set Environment Variables (if needed)
Skip for now (frontend only, no backend secrets needed for this deployment)

### Step 4: Deploy
Click **"Deploy"** button

Your site is now live! 🎉

---

## **Post-Deployment Setup**

### Add Custom Domain (Optional)
1. Go to your Vercel project dashboard
2. Click **"Settings"** → **"Domains"**
3. Add your custom domain (e.g., `sk-technology-clothes.com`)
4. Update DNS records with provider

### Add Custom Domain from GitHub
1. Push any changes to main branch
2. Vercel automatically redeploys

---

## 📊 Deployment Checklist

- ✅ Project pushed to GitHub
- ✅ `package.json` configured correctly
- ✅ `vite.config.js` exists
- ✅ `vercel.json` configured with rewrites
- ✅ No environment secrets in frontend code
- ✅ Build command: `npm run build`
- ✅ Output directory: `dist`

---

## 🔗 Important URLs After Deployment

| Resource | URL |
|----------|-----|
| **Live Frontend** | `https://sk-technology-clothes.vercel.app` (auto-assigned) |
| **Custom Domain** | `https://your-domain.com` (if configured) |
| **Vercel Dashboard** | https://vercel.com/dashboard |
| **Project Settings** | `https://vercel.com/dashboard/[project-id]/settings` |

---

## 🧪 Testing After Deployment

### Test Key Features:
1. ✅ Homepage loads
2. ✅ Navbar displays correctly
3. ✅ SK Technology logo visible
4. ✅ Contact information in footer
5. ✅ Newsletter signup works
6. ✅ Product images load
7. ✅ Responsive on mobile

---

## 🛠️ Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -r .next dist node_modules
npm install
npm run build
```

### Images Not Loading
- Ensure image paths in code are relative: `Images/jacket.webp`
- Check browser console for 404 errors
- Verify images exist in repository

### Navbar Text Overlapping
- Already fixed in local build
- CSS changes are included in deployment

### Email Not Working
- Frontend only - email functionality is display-only
- Backend would be needed for actual email sending

---

## 📈 Performance Tips

1. **Enable Vercel Analytics**
   - Go to Project Settings → Analytics
   - Enable Web Vitals

2. **Enable Automatic Image Optimization**
   - Vercel automatically optimizes images
   - Use `.webp` formats for better compression

3. **Cache Static Assets**
   - Already configured in `vercel.json`
   - Assets cached for 1 year

---

## 🔄 Continuous Deployment

After initial deployment:
1. Any push to `main` branch auto-deploys
2. Pull requests get preview deployments
3. Failed deploys don't affect live site
4. Rollback available in deployment history

---

## 📞 Backend (FastAPI) Deployment

If you need backend later:

### Option 1: Render.com (Recommended)
- Supports Python/FastAPI
- Free tier available
- Database included

### Option 2: Railway.app
- Simple deployment
- Good free tier
- Good database support

### Option 3: Heroku
- Requires paid plan now
- Full Python support

---

## 🎯 Next Steps

1. ✅ Deploy frontend to Vercel (this guide)
2. 📧 Deploy backend to Render/Railway (if needed)
3. 🔗 Connect backend API to frontend
4. 🌍 Add custom domain
5. 📊 Set up analytics

---

## 📚 Useful Resources

- **Vercel Docs:** https://vercel.com/docs
- **Vite Deployment:** https://vitejs.dev/guide/static-deploy.html
- **GitHub Integration:** https://vercel.com/docs/git/vercel-for-github

---

**You're ready to deploy! 🚀**

For questions, check Vercel's support or the official documentation.
