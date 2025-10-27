# Architect Platform - Quick Start Guide

## 🚀 Running the Application

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- Node.js 18+ and npm
- MongoDB Atlas account (or local MongoDB)

### 1. Start Backend (Port 8080)

```bash
cd backend
./mvnw spring-boot:run
```

Or run in background:
```bash
cd backend
./mvnw spring-boot:run > /tmp/backend.log 2>&1 &
```

Check if backend is running:
```bash
curl http://localhost:8080/api/projects
```

### 2. Start Frontend (Port 3000)

```bash
cd frontend
npm install  # First time only
npm run dev
```

Or run in background:
```bash
cd frontend
npm run dev > /tmp/frontend.log 2>&1 &
```

Visit: http://localhost:3000

---

## 🧪 Testing the Application

### Quick API Test

```bash
# Register a user
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test@123",
    "fullName": "Test User"
  }'

# Login and get token
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "Test@123"
  }'

# Use the token from response to create a project
TOKEN="<paste-token-here>"
curl -X POST http://localhost:8080/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "My Project",
    "description": "Test project",
    "category": "residential",
    "location": "City",
    "status": "In Progress"
  }'
```

### Run Comprehensive Test Script

```bash
chmod +x test-apis.sh
./test-apis.sh
```

---

## 📋 Available API Endpoints

### Authentication (Public)
- POST `/api/auth/register` - Register new admin user
- POST `/api/auth/login` - Login and get JWT token

### Projects
- GET `/api/projects` - Get all projects (public)
- GET `/api/projects/{id}` - Get project by ID (public)
- GET `/api/projects/search?query=keyword` - Search projects (public)
- GET `/api/projects/category/{category}` - Filter by category (public)
- POST `/api/projects` - Create project (requires auth)
- PUT `/api/projects/{id}` - Update project (requires auth)
- DELETE `/api/projects/{id}` - Delete project (requires auth)

### Photos
- GET `/api/photos` - Get all photos (public)
- GET `/api/photos/{id}` - Get photo by ID (public)
- GET `/api/photos/project/{projectId}` - Get photos for project (public)
- POST `/api/photos/upload` - Upload photo (requires auth)
- DELETE `/api/photos/{id}` - Delete photo (requires auth)

---

## 🔑 Authentication

Protected endpoints require JWT token in Authorization header:

```bash
Authorization: Bearer <your-jwt-token>
```

Token expires after 24 hours.

---

## 🛠️ Troubleshooting

### Backend won't start - Port 8080 in use
```bash
# Kill process using port 8080
lsof -ti:8080 | xargs kill -9
```

### Frontend won't start - Port 3000 in use
```bash
# Kill process using port 3000
lsof -ti:3000 | xargs kill -9
```

### MongoDB connection error
1. Check `backend/src/main/resources/application.properties`
2. Verify MongoDB URI is correct
3. Ensure MongoDB Atlas allows connections from your IP

### JWT token errors
- Ensure JWT secret in `application.properties` is at least 64 characters
- Current secret is 72 characters for HS512 algorithm

---

## 📊 Checking Logs

### Backend logs
```bash
tail -f /tmp/backend.log
```

### Frontend logs
```bash
tail -f /tmp/frontend.log
```

### Filter for errors
```bash
tail -100 /tmp/backend.log | grep -i error
```

---

## 🌐 Default Credentials

After first registration, you can use these test users:

- **Username:** admin / **Password:** <set during registration>
- **Username:** testadmin / **Password:** testadmin123
- **Username:** architect / **Password:** architect123
- **Username:** apitest / **Password:** Test@123

---

## 🎨 Frontend Routes

- `/` - Home page with project gallery
- `/login` - Admin login page
- `/dashboard` - Admin dashboard (requires auth)
- `/projects/[id]` - Project detail page
- `/dashboard/projects/new` - Create new project
- `/dashboard/projects/[id]/edit` - Edit project

---

## 📦 Tech Stack

### Backend
- Spring Boot 3.2.0
- Spring Security with JWT
- MongoDB with Spring Data
- Maven build system
- Java 17

### Frontend
- Next.js 14
- React 18
- Tailwind CSS
- Axios for API calls
- TypeScript

### Database
- MongoDB Atlas (cloud)
- Collections: admins, projects, photos

---

## ✅ Health Check

All services running correctly:
```bash
# Check backend
curl http://localhost:8080/api/projects

# Check frontend
curl http://localhost:3000

# Check both
echo "Backend:" && curl -s http://localhost:8080/api/projects | grep -q "\[" && echo "✅ OK" || echo "❌ FAIL"
echo "Frontend:" && curl -s http://localhost:3000 | grep -q "DOCTYPE" && echo "✅ OK" || echo "❌ FAIL"
```

---

*Last updated: October 26, 2025*
