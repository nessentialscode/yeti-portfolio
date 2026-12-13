# LEGO Developer Portfolio — Full-Stack Monorepo

> Migrated from a static vanilla web portfolio into a high-performance modern full-stack web application.
> Built with **React 18 + TypeScript + Vite**, **NestJS 10 + TypeScript**, and **SQLite + Prisma ORM**.

---

## Architecture Overview

```
lego-project-monorepo/
├── package.json                      # Monorepo workspaces & orchestration scripts
├── .env.example                      # Root environment configuration template
├── packages/
│   └── shared/                       # Shared contracts, DTO interfaces, and types
│       ├── package.json
│       ├── tsconfig.json
│       └── src/
│           └── index.ts              # ProjectItem, ArticleItem, ContactMessage, DinoScore
└── apps/
    ├── backend/                      # NestJS Modular Backend
    │   ├── package.json
    │   ├── nest-cli.json
    │   ├── tsconfig.json
    │   ├── prisma/
    │   │   ├── schema.prisma         # SQLite models (Project, Article, Contact, DinoScore)
    │   │   └── dev.db               # Local SQLite database
    │   ├── src/
    │   │   ├── main.ts               # Entrypoint (CORS, validation pipes, exception filter)
    │   │   ├── app.module.ts         # Root orchestration module
    │   │   ├── common/
    │   │   │   ├── filters/          # Centralized HttpException filter
    │   │   │   └── interceptors/     # Standardized ApiResponse format interceptor
    │   │   ├── database/             # PrismaService & automatic database SeedService
    │   │   └── modules/
    │   │       ├── projects/         # Projects CRUD & case-study endpoints
    │   │       ├── articles/         # Writings archive, search, and category counts
    │   │       ├── contact/          # Direct inquiry submissions with validation
    │   │       ├── scores/           # Dino Runner high-scores & leaderboards
    │   │       └── health/           # Service healthcheck
    │   └── Dockerfile                # Production multi-stage container build
    └── frontend/                     # React + TypeScript + Vite Application
        ├── package.json
        ├── vite.config.ts            # Proxy /api to backend, path aliases
        ├── vercel.json               # SPA client-side routing config
        ├── index.html                # Editorial typography and head metadata
        ├── public/
        │   └── assets/               # Production assets (images, project captures, PDFs)
        └── src/
            ├── main.tsx              # React DOM bootstrap
            ├── App.tsx               # React Router routes & providers
            ├── index.css             # Preserved design tokens, themes, & layout
            ├── context/
            │   ├── ThemeContext.tsx  # Light/Dark mode with localStorage sync
            │   └── PageTransitionContext.tsx # 12-column staggered editorial curtain wipe
            ├── services/
            │   └── api.ts            # Centralized API client with fallback tolerance
            ├── pages/
            │   ├── HomePage.tsx      # Hero, About, Projects showcase, Works, Chat, Dino
            │   ├── WebDevPage.tsx    # Dual mockups (Mobile/Desktop), autoscroll, case studies
            │   └── WritingsPage.tsx  # Writings archive, search, category tabs, modal reader
            └── components/
                ├── layout/           # Header (clocks ticker), NavigationDrawer, Footer
                └── home/             # Hero, About, SelectedProjects, Works, Chat, Dino
```

---

## NestJS API Modules & Endpoints

Base URL: `http://localhost:4000/api`

| Endpoint | Method | Description |
|---|---|---|
| `/api/projects` | `GET` | Retrieve all 4 portfolio builds with tags and case study metadata |
| `/api/projects/:id` | `GET` | Retrieve single project details by ID |
| `/api/articles` | `GET` | Retrieve articles list with optional `?category=` and `?search=` query filters |
| `/api/articles/categories/counts` | `GET` | Retrieve article counts mapped per category key |
| `/api/articles/:id` | `GET` | Retrieve full article content (prose, poem verse, or Arabic thesis) |
| `/api/contact` | `POST` | Submit a project inquiry (validated via class-validator DTO) |
| `/api/contact` | `GET` | List submitted inquiries |
| `/api/scores/high` | `GET` | Retrieve current Dino Runner high score |
| `/api/scores` | `POST` | Submit a score run; persists new record and flags high score |
| `/api/scores/leaderboard` | `GET` | Top 10 Dino Runner scores |
| `/api/health` | `GET` | Uptime and service health check |

---

## Database & Persistence Strategy

- **Database:** SQLite
- **ORM:** Prisma Client (`@prisma/client` + `prisma`)
- **Location:** `apps/backend/prisma/dev.db`
- **Auto-Seeding:** On startup, `SeedService` automatically verifies whether tables are empty and seeds:
  - 4 detailed project showcase case studies (dento-care, Smile-Dentos, al-shahama, naturals-salon)
  - 12 comprehensive articles (Arabic Yusuf al-Qaradawi thesis, Islamic stock market analysis, ML in Islamic finance, poems, features, essays)
  - Initial Dino Runner high score (980)

---

## Installation & Running Locally

### 1. Prerequisites
- Node.js `v18+` (tested on Node v24.16.0)
- npm `v9+` (tested on npm 11.13.0)

### 2. Install Dependencies
```bash
npm install
```

### 3. Build Shared Packages & Initialize Database
```bash
npm run build:shared
cd apps/backend && npx prisma db push && cd ../..
```

### 4. Run Development Servers
Run frontend and backend simultaneously:

- **Frontend Dev Server (Port 5173):**
  ```bash
  npm run dev:frontend
  ```
- **Backend Dev Server (Port 4000):**
  ```bash
  npm run dev:backend
  ```

Visit the application at: **`http://localhost:5173`**

---

## Build & Test Commands

- **Build everything (Shared + Backend + Frontend):**
  ```bash
  npm run build
  ```
- **Build Frontend only:**
  ```bash
  npm run build:frontend
  ```
- **Build Backend only:**
  ```bash
  npm run build:backend
  ```
- **Run Backend Tests:**
  ```bash
  npm run test
  ```

---

## Deployment Guide

### Frontend Deployment (Vercel)
1. Link the repository to **Vercel**.
2. Configure project settings:
   - **Framework Preset:** Vite
   - **Root Directory:** `apps/frontend` (or repository root with Build Command `npm run build:frontend` and Output Directory `apps/frontend/dist`)
   - **Environment Variables:**
     - `VITE_API_URL`: Your deployed NestJS backend URL (e.g. `https://api.yourdomain.com/api`)
3. `apps/frontend/vercel.json` contains rewrites so that client-side SPA routing (`/web-development`, `/writings`) operates smoothly.

### Backend Deployment (Node.js / Docker / PaaS)
Deploy the NestJS backend to any Node.js hosting platform (Render, Railway, Fly.io, DigitalOcean App Platform, AWS ECS):

1. **Environment Variables:**
   - `PORT`: `4000` (or platform assigned port)
   - `NODE_ENV`: `production`
   - `DATABASE_URL`: `"file:./prisma/dev.db"` (or persistent volume path)
   - `CORS_ORIGIN`: Your production frontend URL (e.g. `https://yourdomain.vercel.app`)
2. **Container Build:**
   A production-ready Dockerfile is provided at `apps/backend/Dockerfile`.
   ```bash
   docker build -f apps/backend/Dockerfile -t lego-backend .
   docker run -p 4000:4000 lego-backend
   ```
