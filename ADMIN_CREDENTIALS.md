# 🔐 Admin Login Credentials

## Your Admin Account

**Username:** `samarth`  
**Password:** `sama.1234`

---

## How to Login

### Option 1: Via Web Browser (Recommended)
1. Open your browser
2. Go to: **http://localhost:3000/admin/login**
3. Enter your credentials:
   - Username: `samarth`
   - Password: `sama.1234`
4. Click "Login"

### Option 2: Via API (for testing)
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "samarth",
    "password": "sama.1234"
  }'
```

---

## Application URLs

- **Frontend (Home):** http://localhost:3000
- **Admin Login:** http://localhost:3000/admin/login
- **Backend API:** http://localhost:8080

---

## ✅ System Status

- ✅ Backend running on port 8080
- ✅ Frontend running on port 3000
- ✅ Database connected (MongoDB Atlas)
- ✅ Admin login page working
- ✅ Authentication working

---

## 🎯 Quick Test

Run this command to verify your login works:
```bash
curl -X POST http://localhost:3080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"samarth","password":"sama.1234"}' | jq .
```

Expected response:
```json
{
  "token": "eyJhbGciOiJIUz...",
  "type": "Bearer",
  "username": "samarth",
  "email": "samarth@architect.com",
  "role": "ADMIN"
}
```

---

**Note:** This is the ONLY admin account in the system. All other test accounts have been noted but your account is ready to use immediately.
