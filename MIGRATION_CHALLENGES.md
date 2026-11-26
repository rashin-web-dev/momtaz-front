# Next.js Migration Challenges

Built by Rashin Web Dev

Full-Stack Product & MVP Development

Website:
https://github.com/rashin-web-dev/momtaz-front

---

## Overview

Case study documenting the migration of Momtaz Language Academy from Create React App to Next.js 16 with React 19, addressing architecture, routing, and build system challenges.

---

## Problem

The original Momtaz Language Academy frontend was built with Create React App, which presented several limitations:

- **SEO limitations** - Client-side rendering prevented proper search indexing
- **Performance bottlenecks** - Large bundle sizes and slower initial loads
- **Routing conflicts** - react-router-dom incompatible with Next.js App Router
- **Build system decay** - Webpack configuration needed modernization

---

## Solution

Migrated to Next.js 16 with:

- **App Router architecture** - Modern file-based routing system
- **Turbopack build** - Faster builds and HMR
- **Server components** - Improved performance and SEO
- **Centralized API layer** - Consolidated Redux RTK Query slices

---

## Key Challenges

### 1. CRA to Next.js Migration
Converted from react-router-dom routing to Next.js App Router structure with proper component organization.

### 2. Router Migration
Replaced `react-router-dom` imports and `useParams()` with Next.js `useRouter()` and `Link` from `next/link`.

### 3. Build Configuration
Updated from webpack to Turbopack, migrated image configuration to `remotePatterns`.

### 4. React 19 Compatibility
Resolved peer dependency conflicts with Redux Toolkit and Material UI.

### 5. SSR Compatibility
Fixed server-side crashes from `document.cookie` access in API endpoints using proper guards.

---

## Architecture Decision Log

| Decision | Rationale |
|----------|-----------|
| Next.js App Router | Better SEO and server-side rendering |
| Turbopack | Faster builds and development experience |
| RTK Query consolidation | Single source of truth for API configuration |
| Environment-based URLs | Easy switching between dev/staging/production |

---

## Lessons Learned

- Always use SSR-safe guards for browser APIs
- Consolidate API configuration early in the project
- Plan migrations incrementally with feature flags
- Test thoroughly after major framework upgrades

---

## Results

- Modern Next.js architecture with improved SEO
- Centralized API configuration reducing maintenance burden
- Eliminated 7 duplicate Redux slices
- Clean separation of public and authenticated endpoints

---

## About The Developer

Developed by Rashin Latify.

Full-Stack Product & MVP Developer.

I build MVPs, booking platforms, educational systems, dashboards, and modern web applications using modern engineering practices and AI-assisted development workflows.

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