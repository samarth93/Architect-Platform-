# Architect Platform

A full-stack architecture portfolio and project management system.

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)
- Java 17+ (for local backend development)
- Maven 3.8+ (for local backend development)

### Setup with Docker (Recommended)

1. **Clone the repository**
```bash
git clone <repository-url>
cd "Architect Protfollio "
```

2. **Run the setup script**
```bash
chmod +x setup.sh
./setup.sh
```

3. **Register your first admin user**
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"admin123","fullName":"Admin User"}'
```

4. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- Admin Login: http://localhost:3000/admin/login

### Local Development Setup

#### Backend
```bash
cd backend
./mvnw spring-boot:run
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📁 Project Structure

```
Architect Portfolio/
├── frontend/          # Next.js application
├── backend/           # Spring Boot application
├── docker-compose.yml # Docker orchestration
├── setup.sh          # Setup automation script
└── README.md         # This file
```

## 🔐 Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_key
```

### Backend (application.properties)
```
spring.data.mongodb.uri=mongodb+srv://...
jwt.secret=your_jwt_secret
jwt.expiration=86400000
```

## 🛠️ Technology Stack

- **Frontend:** Next.js 14, TailwindCSS, Framer Motion
- **Backend:** Spring Boot 3, MongoDB, JWT
- **Deployment:** Docker, Docker Compose

## 📚 API Documentation

See [README.md](./README.md) for complete API documentation.

## 📝 License

© 2025 Architect Platform. All rights reserved.
