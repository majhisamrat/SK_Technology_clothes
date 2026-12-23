# 🎉 Suedo Jacket Store - Local Setup Complete!

## ✅ Your Application is Running!

### 🌐 Access Points

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:3001 | React application |
| **Backend API** | http://localhost:8001 | FastAPI REST API |
| **API Docs** | http://localhost:8001/docs | Interactive Swagger UI |
| **Alternative API Docs** | http://localhost:8001/redoc | ReDoc documentation |

---

## 📊 Database

- **Type**: SQLite (Local Development)
- **Location**: `backend/suedo.db`
- **Status**: ✅ Seeded with 13 jacket products and demo users

---

## 👥 Demo Accounts

### Admin Account
- **Email**: `admin@suedo.atelier`
- **Password**: `AdminPassword123!`

### Collector Account
- **Email**: `collector@suedo.com`
- **Password**: `CollectorPassword123!`

---

## 🧪 Testing the API

### Option 1: Swagger UI (Recommended)
1. Open: http://localhost:8001/docs
2. Click the **Authorize 🔒** button (top right)
3. Enter credentials above
4. Test all endpoints with auto-filled bearer token

### Option 2: Postman
1. Import `backend/postman_collection.json`
2. Run the login request to auto-fetch JWT token
3. Test all authenticated endpoints

---

## 📦 Project Structure

```
jacket_store/
├── frontend/           # React + Vite (Port 3001)
│   ├── src/
│   ├── public/
│   └── vite.config.js
├── backend/            # FastAPI + SQLAlchemy (Port 8001)
│   ├── app/
│   │   ├── models/     # Database models
│   │   ├── routers/    # API endpoints
│   │   ├── schemas/    # Request/Response validation
│   │   └── crud/       # Database operations
│   ├── .env            # Configuration (SQLite)
│   ├── suedo.db        # SQLite database (auto-created)
│   └── seed_data.py    # Database seeder
└── Images/             # Product images
```

---

## 🚀 Deployment to Vercel

When ready to deploy:

1. **Backend**: Deploy to Render or Railway with MySQL/PostgreSQL connection string
2. **Frontend**: Deploy to Vercel (automatic from main branch)
3. **Update `.env`**: Change to production database URL
4. **Update CORS**: Update `ALLOWED_ORIGINS` in production `.env`

---

## 🛠️ Common Commands

### Restart Backend
```powershell
cd backend
.\\.venv\\Scripts\\uvicorn.exe app.main:app --reload --port 8001
```

### Restart Frontend
```powershell
npm run dev
```

### Reset Database
```powershell
# Delete the database
Remove-Item backend/suedo.db

# Re-seed
cd backend
& ".\\.venv\\Scripts\\python.exe" seed_data.py
```

### Seed Database Again
```powershell
cd backend
& ".\\.venv\\Scripts\\python.exe" seed_data.py
```

---

## 🐛 Troubleshooting

### Port Already in Use
- Change port in startup command (e.g., `--port 8002` for backend)
- Or kill the process using the port

### Database Locked
- Delete `backend/suedo.db` and re-run seed_data.py

### CORS Errors
- Check `ALLOWED_ORIGINS` in `backend/.env`
- Make sure frontend URL matches

---

## 📝 Notes

- **SQLite for Development**: Easy local testing, no MySQL setup needed
- **Switch to MySQL/PostgreSQL**: Update `DATABASE_URL` in `.env` before deployment
- **Hot Reload**: Both frontend and backend support hot reload during development
- **API Consistency**: All endpoints are production-ready with proper error handling

---

**Happy Coding! 🚀**
