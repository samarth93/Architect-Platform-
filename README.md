# 🏗️ Architect Platform — Digital Portfolio & Construction Project Management System

## ✅ Current Status: FULLY OPERATIONAL

**Last Updated:** October 26, 2025  
**Build Status:** ✅ Passing  
**Tests:** ✅ 16/16 Passed (100%)  
**Backend:** ✅ Running on port 8080  
**Frontend:** ✅ Running on port 3000  
**Database:** ✅ Connected to MongoDB Atlas  

> **Quick Start:** See [QUICK_START.md](QUICK_START.md) for setup instructions  
> **Test Results:** See [TEST_RESULTS.md](TEST_RESULTS.md) for detailed test results  
> **Final Report:** See [FINAL_REPORT.md](FINAL_REPORT.md) for complete summary

---

## 1. Overview

**Architect Platform** is a full-stack system designed for architecture and construction firms.  
It functions as a **digital portfolio**, **lead generation hub**, and **admin management system**.  
Built to showcase design quality while maintaining technical precision and high performance.

The website follows a **modern architectural theme** — clean layout, grid-based sections, minimalist typography, and construction-inspired accents (neutral palette, geometric icons, blueprint-style sections).

---

## 2. Tech Stack

### Frontend — (Next.js)
- **Next.js 14+ (App Router)** — SSR for SEO & performance
- **TailwindCSS** — Responsive & minimal design system
- **Framer Motion** — Subtle animations for smooth UI
- **NextAuth.js (JWT/Session)** — Admin authentication
- **React Query / SWR** — Optimized data fetching
- **Axios / Fetch API** — API communication
- **Lucide Icons** — Architectural line icons (tools, buildings, etc.)

### Backend — (Spring Boot)
- **Spring Boot 3+ (Java 17)** — RESTful API server
- **Spring Security + JWT** — Secure admin login and token validation
- **Spring Data MongoDB** — ORM integration
- **Spring Web + Lombok** — Controller & model structure simplification
- **Custom Exception Handling** — Uniform error responses

### Database — (MongoDB Cloud)
- **MongoDB Atlas URI:**  
  `mongodb+srv://palsamarth9:sama.1234@cluster0.ptktblo.mongodb.net/?appName=Cluster0`

### Recommended Enhancements
- **Redis Cache** — Cache project listings & gallery
- **AWS S3 / CloudFront CDN** — Store & serve high-resolution project media
- **Docker + Nginx** — Unified production deployment
- **GitHub Actions / Jenkins** — Automated CI/CD
- **Helmet Middleware** — Security headers for production

---

## 3. System Architecture

```mermaid
graph TD
A[Next.js Frontend] -->|REST API Calls| B(Spring Boot Backend)
B -->|MongoDB Driver| C[MongoDB Atlas Cloud]
B -->|JWT Auth| A
A -->|Admin Login| D[Admin Dashboard]
D -->|CRUD Projects/Photos| B
```

---

## 4. Design Theme

| Element | Description |
|---------|-------------|
| **Color Palette** | Shades of concrete gray, steel blue, and warm beige |
| **Typography** | Sans-serif (Inter, Lato) — geometric and professional |
| **Layout** | Grid-based, balanced white space, blueprint-style borders |
| **Animations** | Smooth transitions using Framer Motion (fade, slide) |
| **Images** | High-resolution project renders, compressed + lazy-loaded |
| **Visual Identity** | Reflects modern construction & architectural precision |

---

## 5. Core Features

| Feature | Description |
|---------|-------------|
| **Admin Authentication** | JWT-based secure login |
| **Project Management** | Create, update, delete, and view projects |
| **Photo Management** | Upload, replace, or remove project photos |
| **Case Studies** | Rich project narratives: context, design process, impact |
| **Client Inquiry** | Contact form following N-M-T-A (Need, Money, Time, Authority) |
| **Testimonials** | Showcase client stories with optional images |
| **Service Definition** | Transparent project scope, process flow, and exclusions |
| **SEO + Performance** | Image CDN, lazy loading, schema markup, compressed media |

---

## 6. Folder Structure

### Frontend (Next.js)
```
frontend/
├── app/
│   ├── page.tsx                 # Homepage with hero banner + featured projects
│   ├── about/page.tsx           # Firm overview & team section
│   ├── projects/page.tsx        # Project gallery & filter
│   ├── contact/page.tsx         # Inquiry form
│   ├── admin/
│   │   ├── login/page.tsx       # Admin login
│   │   ├── dashboard/page.tsx   # Admin dashboard
│   │   ├── projects/page.tsx    # CRUD interface for projects
│   │   └── photos/page.tsx      # Manage photos
│
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ProjectCard.tsx
│   ├── AdminForm.tsx
│   ├── CaseStudyCard.tsx
│
├── lib/
│   ├── api.ts
│   └── auth.ts
│
└── styles/
    └── globals.css
```

### Backend (Spring Boot)
```
backend/
├── src/main/java/com/architect/platform/
│   ├── controller/
│   │   ├── ProjectController.java
│   │   ├── PhotoController.java
│   │   └── AuthController.java
│   ├── model/
│   │   ├── Project.java
│   │   ├── Photo.java
│   │   └── Admin.java
│   ├── repository/
│   │   ├── ProjectRepository.java
│   │   └── AdminRepository.java
│   ├── service/
│   │   ├── ProjectService.java
│   │   ├── PhotoService.java
│   │   └── AuthService.java
│   ├── security/
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtFilter.java
│   │   └── SecurityConfig.java
│   └── ArchitectPlatformApplication.java
│
└── src/main/resources/
    └── application.properties
```

---

## 7. API Endpoints

### Auth APIs
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| POST | `/api/auth/register` | Register new admin |

### Project APIs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Fetch all projects |
| POST | `/api/projects` | Create new project (Admin) |
| PUT | `/api/projects/{id}` | Update existing project |
| DELETE | `/api/projects/{id}` | Delete project |

### Photo APIs
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/photos/upload` | Upload photo |
| DELETE | `/api/photos/{id}` | Delete photo |

---

## 8. Setup Instructions

### Clone the Repository
```bash
git clone https://github.com/your-org/architect-platform.git
cd architect-platform
```

### Run Backend
```bash
cd backend
./mvnw spring-boot:run
```

### Run Frontend
```bash
cd frontend
npm install
npm run dev
```

### Environment Variables

**Backend** (`backend/src/main/resources/application.properties`):
```properties
spring.data.mongodb.uri=mongodb+srv://palsamarth9:sama.1234@cluster0.ptktblo.mongodb.net/?appName=Cluster0
jwt.secret=your_jwt_secret_key
```

**Frontend** (`frontend/.env.local`):
```bash
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXTAUTH_SECRET=your_next_secret
```

---

## 9. Admin Section Overview

| Section | Access | Functionality |
|---------|--------|---------------|
| **Login** | Public | Secure JWT-based admin login |
| **Dashboard** | Protected | Overview of total projects & activity |
| **Manage Projects** | Admin | Add, edit, delete project data |
| **Manage Photos** | Admin | Upload, compress, and remove media |
| **Settings** | Admin | Manage profile or credentials |

---

## 10. Deployment

### Docker Compose Setup
```bash
docker-compose up --build
```

### Recommended Production Stack
- **Nginx Reverse Proxy** (Next.js + Spring Boot)
- **Dockerized containers** for backend & frontend
- **MongoDB Atlas** (cloud)
- **Optional Redis container** for cache

---

## 11. Design Reference Notes

- Minimal and architectural layout — inspired by real-world architect firm websites.
- Avoid heavy gradients; focus on clarity, geometry, and professional structure.
- All animations under 300ms.
- Maintain consistent aspect ratio for project photos.
- Use lazy loading for high-resolution images.
- Follow accessibility standards (contrast, keyboard navigation).

---

## 12. Future Enhancements

- Role-based access (Super Admin, Editor)
- Auto image compression via AWS Lambda
- Case study analytics dashboard
- 3D model integration (Twinmotion/Unreal)
- AR/VR preview mode for clients

---

## 13. License

© 2025 Architect Platform. All rights reserved.
