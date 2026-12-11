# Momtaz Language Academy

A modern, responsive educational platform for language learning with course management, teacher profiles, and video content. Built as a frontend application with Next.js 16 (App Router), React 19, Redux Toolkit Query, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=flat&logo=tailwindcss)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=flat&logo=redux)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=flat&logo=cloudflare)

**Live Demo:** https://www.momtaz-academy.ir/
**Portfolio Case Study:** https://www.rashin-web-dev.com/projects/momtaz-language-academy
**Repository:** https://github.com/rashin-web-dev/momtaz-front

---

## Project Overview

Momtaz Language Academy is a frontend web application for an international language school with branches in Amsterdam and Berlin. The platform showcases language courses (English, German, French, Spanish), instructor profiles, educational videos, and branch-specific information.

**Target Audience:**
- Students seeking language education
- Parents exploring courses for children
- Prospective learners interested in language programs

**Problem Solved:**
Traditional language schools often rely on outdated static websites that don't effectively communicate course offerings or provide a modern user experience for course discovery.

**My Role:**
Frontend development within a team. I was responsible for the complete frontend architecture, implementation, API integration, responsive design, and deployment configuration. Backend (Django REST Framework) and product strategy were handled by other team members.

---

## Key Features

### User-Facing Features
- **Course Catalog** — Browse and filter courses by language, level (Kids, Teens, Adults), and availability
- **Teacher Profiles** — Instructor showcase with certifications, expertise, and branch assignments
- **Video Gallery** — Educational content and academy life videos with category filtering
- **Multi-Branch Support** — Location-specific instructor listings for Amsterdam and Berlin
- **Fully Responsive** — Mobile-first design optimized for all devices and screen sizes
- **RTL/LTR Support** — Prepared for Persian/Farsi localization with bundled fonts

### Technical Features
- **Next.js 16 App Router** — Server Components for SEO-critical pages, Client Components for interactivity
- **Redux Toolkit Query** — Centralized API layer with caching, optimistic updates, and environment-aware base configuration
- **Tailwind CSS + Custom Design System** — Utility-first styling with consistent component patterns
- **Framer Motion & react-awesome-reveal** — Smooth animations and scroll-triggered reveals
- **JSON-LD Structured Data** — Schema.org markup for LanguageSchool and SoftwareApplication
- **Cloudflare Workers Deployment** — Edge deployment via OpenNext adapter

---

## Technical Implementation

### Architecture

```
Frontend (Next.js 16 App Router)
    ↓
Redux Toolkit Query (API Layer)
    ↓
Backend API (Django REST Framework)
```

- **Frontend:** Server-side rendered React application using App Router with hybrid rendering (static + dynamic routes)
- **State Management:** RTK Query for server state; React Context for client-side search/global UI state
- **Styling:** Tailwind CSS with custom component classes and design tokens
- **Deployment:** Cloudflare Workers via OpenNext for edge performance

### Project Structure

```
momtaz-front/
├── app/                          # Next.js App Router pages
│   ├── layout.jsx                # Root layout, metadata, providers
│   ├── page.jsx                  # Homepage composition
│   ├── about/page.jsx
│   ├── contact/page.jsx
│   ├── courses/page.jsx
│   ├── course/[id]/page.jsx
│   ├── teacher/[slug]/page.jsx
│   ├── video/[type]/page.jsx
│   └── branch/[id]/page.jsx
├── src/
│   ├── components/               # Reusable UI components
│   │   ├── Gallery.jsx           # Hero carousel with video support
│   │   ├── CourseList.jsx        # Filterable course grid
│   │   ├── CourseCard.jsx        # Individual course card
│   │   ├── TeacherList.jsx       # Teacher grid with branch filtering
│   │   ├── TeacherCard.jsx       # Teacher profile card
│   │   ├── VideoList.jsx         # Video gallery with tabs
│   │   ├── BaseHeader.jsx        # Main navigation
│   │   ├── TopHeader.jsx         # Contact bar
│   │   ├── Footer.jsx
│   │   ├── Branch.jsx            # Branch selector
│   │   ├── SearchContext.js      # Global search state
│   │   ├── SEO.jsx               # JSON-LD injection
│   │   └── ...
│   ├── landing/Index.jsx         # Homepage section composition
│   ├── redux/
│   │   ├── store.js              # RTK store configuration
│   │   └── services/             # RTK Query API slices
│   │       ├── baseConfig.js     # Environment-aware base queries
│   │       ├── course/courseAPI.js
│   │       ├── teacher/teacherAPI.js
│   │       ├── gallery/galleryAPI.js
│   │       ├── gallery/videoAPI.js
│   │       ├── education/educationAPI.js
│   │       └── auth/             # Auth endpoints (login, register, etc.)
│   ├── lib/api.js                # API base URL & auth header helpers
│   └── pages/                    # Legacy Pages Router components (being migrated)
├── public/                       # Static assets
├── screenshots/                  # Project screenshots for documentation
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind configuration
└── package.json
```

### API Integration

The frontend communicates with a Django REST Framework backend via Redux Toolkit Query:

- **Centralized Base Configuration** (`src/redux/services/baseConfig.js`) — Single source of truth for API base URL and auth headers, supporting both development and production environments
- **Domain-Organized Slices** — Separate API slices for courses, teachers, gallery, education, and auth
- **SSR-Compatible** — Fixed server-side crashes from `document.cookie` access by moving auth header logic to a client-safe utility
- **TypeScript Interfaces** — Strongly typed API responses for course, teacher, video, and branch entities

### Responsive Design

- **Mobile-First Approach** — Tailwind's responsive utilities (`sm:`, `md:`, `lg:`, `xl:`) throughout
- **Breakpoints:** 640px, 768px, 1024px, 1280px
- **Touch-Friendly** — Adequate tap targets, swipeable carousels (Swiper), mobile navigation drawer
- **Tested On:** Chrome DevTools device toolbar, physical iOS/Android devices

### Performance & SEO

- **Static Generation** — Homepage, about, contact, courses listing prerendered at build time
- **Dynamic Routes** — Course detail, teacher detail, video pages server-rendered on demand
- **Metadata API** — Per-route `metadata` exports for title, description, Open Graph, Twitter cards
- **JSON-LD** — Structured data for LanguageSchool (homepage) and Course/Profile (detail pages)
- **Image Optimization** — Next.js Image component with remote patterns for Cloudinary and backend media
- **Font Optimization** — `next/font/local` for self-hosted web fonts (Roboto, Yekan Bakh)

---

## Engineering Decisions & Challenges

### Next.js 16 Migration (from CRA)
Upgraded from Create React App to Next.js 16 with React 19. Key migrations:
- React Router → Next.js App Router (file-based routing)
- Webpack → Turbopack (development)
- Client-only rendering → Hybrid SSR/SSG
- Context-based API calls → RTK Query with caching

### API Layer Refactor
Consolidated 7 duplicate RTK Query slice definitions into a centralized `baseConfig.js` with `publicBaseQuery` and `authedBaseQuery` factories. This eliminated environment-specific URL scattering and simplified auth header management.

### SSR Compatibility Fix
Resolved `document.cookie` access crashes during server-side rendering by extracting auth header logic into a client-only utility (`src/lib/api.js`) that safely reads cookies only in browser context.

### Dual Router Transition
The codebase currently uses both App Router (`app/`) for new pages and legacy Pages Router components (`src/pages/`) for auth flows. The migration is incremental to maintain stability.

---

## My Contribution & Responsibilities

As the **frontend developer** on a team project:

| Area | My Responsibility |
|------|-------------------|
| Frontend Architecture | Next.js 16 App Router setup, routing strategy, component hierarchy |
| UI Implementation | All user-facing components: hero, course catalog, teacher profiles, video gallery, branch selector, forms |
| API Integration | RTK Query setup, base configuration, all API slices, TypeScript interfaces |
| State Management | Redux store, RTK Query middleware, React Context for search/UI state |
| Responsive Design | Mobile-first Tailwind implementation, breakpoint testing, RTL preparation |
| Performance | Static generation strategy, image optimization, font loading, bundle analysis |
| Deployment | Cloudflare Workers + OpenNext configuration, environment management |
| Code Quality | ESLint setup, TypeScript strict mode, component patterns, documentation |

**Not my responsibility:** Backend API (Django), database design, product strategy, UX research, content creation, DevOps infrastructure beyond frontend deployment.

---

## Installation & Development

### Prerequisites
- Node.js 18+ (Node 20+ recommended)
- npm or pnpm

### Installation
```bash
git clone https://github.com/rashin-web-dev/momtaz-front.git
cd momtaz-front
npm install
```

### Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Required variables:
| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `https://momtaz.onrender.com` |
| `BASE_MAIN` | Admin/media base URL | `https://momtaz.onrender.com/admin/` |

### Development Server
```bash
npm run dev
```
Open http://localhost:3000

### Available Scripts
```bash
npm run dev              # Start development server (Turbopack)
npm run build            # Production build
npm run cloudflare-build # Build for Cloudflare Workers via OpenNext
npm run preview          # Preview Cloudflare build locally
npm run deploy           # Deploy to Cloudflare Workers
npm run lint             # Run ESLint
```

---

## Screenshots

### Homepage
![Homepage](screenshots/homepage.png)
*Hero section with course highlights, language showcase, and animated gallery*

### Course Catalog
![Courses](screenshots/courses.png)
*Filterable course listings with level indicators, language tags, and book information*

### Teacher Profiles
![Teachers](screenshots/teachers.png)
*Instructor showcase with certifications, expertise areas, and branch assignments*

### Mobile Experience
![Mobile](screenshots/mobile.png)
*Fully responsive design with mobile navigation drawer and optimized layouts*

---

## Future Improvements

- Payment integration for online course registration
- User dashboard for enrolled students
- Real-time chat with instructors
- Advanced search and filtering with Algolia or similar
- Multi-language content (Persian/Farsi, German, Dutch)
- Automated visual regression testing
- Storybook component documentation

---

## Credits & Ownership

**Project:** Momtaz Language Academy  
**Frontend Development:** Rashin Latify (Rashin Web Dev)  
**Backend Development:** Team members (Django REST Framework)  
**Design & Product:** Collaborative team effort  
**Deployment:** Cloudflare Workers via OpenNext  

This repository contains the frontend application only. The backend API is maintained separately.

---

## License

Private repository — portfolio demonstration purposes only.

---

*Built by [Rashin Web Dev](https://www.rashin-web-dev.com) — React & Next.js Developer | Agency Partner*