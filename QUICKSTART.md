# 🚀 Quick Start Guide - BIHER Backend API

Get the backend running in 5 minutes!

## Prerequisites
- Node.js (v14+)
- MongoDB (local or connection string)
- npm or yarn

## 🎯 Step 1: Start MongoDB

### Windows
```bash
mongod
```

### Mac
```bash
brew services start mongodb-community
```

### Docker (Alternative)
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

## 🎯 Step 2: Setup Backend

```bash
cd backend
npm install
```

## 🎯 Step 3: Create .env File

Create `backend/.env`:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/biher-college
JWT_SECRET=your_secret_key_here
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:19006,http://localhost:8081
```

## 🎯 Step 4: Start Server

```bash
npm run dev
```

Output should show:
```
🚀 Server running on port 3000
✅ MongoDB connected successfully
```

## ✅ Verify It's Working

Test the health check:
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "✅ Server is running",
  "timestamp": "2024-10-26T..."
}
```

## 🧪 Test Login API

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"student","password":"4321"}'
```

Expected response:
```json
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {...}
}
```

## 🔐 Test Protected Endpoint

Get the token from login, then:
```bash
curl http://localhost:3000/api/student/dashboard \
  -H "Authorization: Bearer <your_token_here>"
```

## 📚 Next Steps

1. **Frontend Integration:** See `BACKEND_INTEGRATION_GUIDE.md`
2. **Full API Docs:** See `backend/README.md`
3. **API Summary:** See `API_SUMMARY.md`

## 🆘 Troubleshooting

### MongoDB Connection Error
```
❌ MongoDB connection failed: connect ECONNREFUSED
```
**Solution:** Make sure MongoDB is running. Try:
```bash
mongod  # Windows/Mac
# or
docker run -p 27017:27017 mongo  # Docker
```

### Port Already in Use
```
Error: listen EADDRINUSE :::3000
```
**Solution:** Change PORT in `.env` or kill process on 3000:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### CORS Error from Frontend
**Solution:** Update `CORS_ORIGIN` in `.env` with your frontend URL

### Module Not Found
```
Cannot find module 'express'
```
**Solution:** Run `npm install` in backend folder

## 📊 Default Test Accounts

| Username | Password | Role |
|----------|----------|------|
| student | 4321 | Student |
| faculty | 1234 | Faculty |

## 🎉 You're All Set!

Your backend is now running. Proceed with:
1. Start the React Native frontend
2. Update the API endpoints in frontend
3. Test the login flow
4. Integrate other APIs

**Questions?** Check the full documentation:
- `backend/README.md` - Complete API reference
- `BACKEND_INTEGRATION_GUIDE.md` - Frontend integration steps
- `API_SUMMARY.md` - Complete overview
