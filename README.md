# Momtaz Language Academy

Built by Rashin Web Dev

Full-Stack Product & MVP Development

Website:
https://github.com/rashin-web-dev/momtaz-front

GitLab:
https://gitlab.com/rashin-web/

[![Production Ready](https://img.shields.io/badge/Production-Ready-blue?style=for-the-badge)]()
[![Case Study](https://img.shields.io/badge/Case%20Study-Educational%20Platform-green?style=for-the-badge)]()
[![Product Development](https://img.shields.io/badge/Product%20Development-Full%20Stack-purple?style=for-the-badge)]()
[![Responsive Design](https://img.shields.io/badge/Responsive-Design-orange?style=for-the-badge)]()
[![Modern Architecture](https://img.shields.io/badge/Modern-Architecture-red?style=for-the-badge)]()
[![AI-Assisted Workflow](https://img.shields.io/badge/AI-Assisted%20Workflow-yellow?style=for-the-badge)]()

A full-stack educational platform for language learning with course management, teacher profiles, and video content for Momtaz Language Academy.

---

## Overview

Momtaz Language Academy is a modern web application designed to showcase and manage language courses for an international language school. The platform serves students, parents, and prospective learners with information about courses, instructors, and academy life across multiple branches in Amsterdam and Berlin.

**Target Audience:**
- Students seeking language education
- Parents exploring courses for children
- Prospective learners interested in language programs

**Problem Solved:**
Traditional language schools struggle with outdated websites that don't effectively communicate their offerings or provide a modern user experience for course discovery and enrollment.

**Why Built:**
To replace an outdated brochure-style website with a dynamic, responsive platform that showcases course offerings, instructor expertise, and academy culture.

---

## Problem

Language academies typically face challenges with:

- **Outdated digital presence** - Static websites that don't reflect modern teaching methods
- **Poor course discovery** - Difficulty for students to find suitable programs
- **Limited branch visibility** - No centralized way to showcase multiple locations
- **Teacher information scattered** - Students can't easily explore instructor profiles
- **No engaging content preview** - Lack of video demonstrations or interactive elements

This project addresses these by providing a comprehensive, modern web experience that transforms how prospective students engage with language education offerings.

---

## Solution

Built as a full-stack Next.js application with:

- **Dynamic course catalog** with filtering by language, level, and availability
- **Teacher profiles** showcasing expertise and branch assignments
- **Video gallery** featuring learning clips and academy life
- **Multi-branch support** with location-specific instructor listings
- **Responsive design** optimized for all devices and screen sizes
- **Performance-focused architecture** with modern React 19 and Next.js 16

---

## Key Features

### User Features
- Browse courses by language (English, German, French, Spanish)
- Filter courses by level (Kids, Teens, Adults)
- View teacher profiles and certifications
- Watch educational videos and academy life content
- Responsive experience across all devices

### Admin Features
- Course management via backend API
- Branch location management
- Video content organization
- Teacher profile management

### Platform Features
- Next.js 16 with React 19
- Redux Toolkit Query for API state management
- Tailwind CSS with custom design system
- Framer Motion animations
- Mobile-first responsive design

---

## Architecture

```
Frontend (Next.js 16)
    ↓
Redux Toolkit Query (API Layer)
    ↓
Backend API (Django REST Framework)
```

- **Frontend**: Server-side rendered React application with App Router
- **State Management**: RTK Query for caching and API integration
- **Styling**: Tailwind CSS with custom component classes
- **Deployment**: Cloudflare Workers via OpenNext

---

## Tech Stack

### Frontend
- Next.js 16 - React framework with App Router
- React 19 - Modern UI library
- Tailwind CSS 3 - Utility-first styling
- Framer Motion - Animation library
- Redux Toolkit - State management

### Backend
- Django REST Framework - API backend
- PostgreSQL - Database

### Infrastructure
- Cloudflare Workers - Serverless deployment
- OpenNext - Next.js adapter for Cloudflare

### Development Tools
- Vite-inspired build with Turbopack
- ESLint for code quality

---

## My Role

As the sole developer, I was responsible for:

- Product architecture and technical decisions
- UI/UX design and component development
- Frontend development with Next.js migration
- API integration and state management
- Responsive design implementation
- Deployment configuration

---

## Challenges & Learnings

### Technical Challenges
- **Next.js 16 Migration**: Upgraded from CRA to Next.js 16 with React 19, requiring migration from react-router-dom and webpack to Turbopack
- **API Layer Refactor**: Consolidated 7 duplicate RTK Query slices into centralized baseConfig for better environment management
- **SSR Compatibility**: Fixed server-side crashes from document.cookie access in API endpoints

### Product Decisions
- Chose Next.js for SEO benefits and performance
- Implemented branch-based filtering for multi-location support
- Designed responsive course cards with dynamic content rotation

---

## Results

- Modern educational platform replacing outdated static site
- Responsive cross-device experience
- Scalable architecture ready for feature expansion
- Improved course discovery workflow
- Clean, maintainable codebase with centralized API configuration

---

## Future Improvements

- Payment integration for online course registration
- User dashboard for enrolled students
- Real-time chat with instructors
- Advanced search and filtering
- Multi-language support

---

## Local Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Environment Variables
Create `.env.local`:
```bash
NEXT_PUBLIC_API_URL=https://momtaz.onrender.com
```

### Development Server
```bash
npm run dev
```
Open http://localhost:3000

### Build Commands
```bash
npm run build      # Production build
npm run preview    # Cloudflare preview
npm run deploy     # Deploy to Cloudflare
npm run lint       # Run ESLint
```

---

## Screenshots

### Homepage
Hero section with course highlights and language showcase

### Course Catalog
Filterable course listings with level indicators and book information

### Teacher Profiles
Instructor showcase with branch assignments

### Video Gallery
Educational and academy-life video content

### Mobile Experience
Fully responsive design for mobile learners

---

## Live Demo

- **Live Website**: https://www.momtaz-academy.ir/
- **Repository**: https://gitlab.com/rashin-web/

---

## About The Developer

Developed by Rashin Latify.

Full-Stack Product & MVP Developer.

I specialize in building MVPs, booking platforms, educational systems, dashboards, and modern web applications using modern engineering practices and AI-assisted development workflows.

My work focuses on:

* Product Thinking
* Full-Stack Development
* Scalable Architecture
* Modern UI/UX
* AI-Assisted Development Workflows

Website:
https://github.com/rashin-web-dev/momtaz-front

GitLab:
https://gitlab.com/rashin-web/

---

Built by Rashin Web Dev