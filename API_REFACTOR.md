# API Layer Refactoring Guide

Built by Rashin Web Dev

Full-Stack Product & MVP Development

Website:
https://github.com/rashin-web-dev/momtaz-front

---

## Overview

Architecture case study for the Momtaz Language Academy API layer refactoring, addressing security, scalability, and maintainability concerns.

---

## Problem

The original API layer had critical architectural issues:

| Problem | Impact |
|---------|--------|
| Hardcoded URLs | Impossible to switch environments |
| SSR crashes | `document.cookie` in endpoint definitions crashes server |
| Missing credentials | Auth cookies never sent with requests |
| Broken FormData | Manual `Content-Type` breaks multipart uploads |
| Duplicate slices | 7 separate RTK Query instances with duplicated config |

---

## Solution

Implemented a centralized API architecture:

1. **Created `src/redux/services/baseConfig.js`** - Single configuration for all RTK Query instances
2. **Fixed SSR guards** - Proper `typeof document` checks for browser APIs
3. **Consolidated auth** - Single `authedBaseQuery` with credentials handling

---

## Architecture

```
API Layer Architecture

Public Endpoints
    ↓
publicBaseQuery (RTK Query)
    ↓
Backend API

Auth Endpoints
    ↓
authedBaseQuery (RTK Query + credentials)
    ↓
Backend API
```

---

## Tech Stack Evolution

| Before | After |
|--------|-------|
| 11 hardcoded URLs | 1 environment variable |
| 7 duplicate slices | Centralized baseConfig |
| SSR crashes | SSR-safe guards |
| Manual FormData headers | Browser-managed multipart |

---

## My Role

As the sole developer, I was responsible for:

- API architecture redesign
- Redux Toolkit Query consolidation
- SSR compatibility fixes
- Authentication flow improvement
- Security configuration

---

## Results

- Centralized environment configuration
- Eliminated SSR crashes
- Proper CSRF token handling
- Reduced Redux DevTools warnings
- Removed 7 dead code files

---

## Lessons Learned

- Never hardcode API URLs in frontend code
- Always guard browser APIs for SSR compatibility
- Let the browser handle FormData Content-Type
- Consolidate API configuration early in projects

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