# API Layer Refactoring Guide

## What Was Wrong

The original API layer had **critical issues** across every file:

| Problem | Details |
|---|---|
| **Hardcoded URLs** | Every RTK API slice had `baseUrl: 'https://momtaz.onrender.com'` — impossible to switch dev/staging/production |
| **SSR crashes** | `loginAPI.js` read `document.cookie` inside endpoint definitions — crashes server-side |
| **Missing credentials** | Auth endpoints lacked `credentials: 'include'` — Django session/CSRF cookies never sent |
| **Broken FormData** | `registerAPI.js` sent `FormData` with `Content-Type: application/x-www-form-urlencoded` — breaks multipart file uploads |
| **7 duplicate slices** | Auth scattered across `loginAPI`, `registerAPI`, `verifyAPI`, `refreshTokenAPI`, `logoutAPI`, `Panel` — each with own baseQuery and middleware |
| **Alias failures** | `src/server/**` files used `@/` path aliases that don't exist in this project — completely dead code |
| **Server `document` access** | `src/lib/api.ts` read cookies via `document.cookie` — crashes in Server Components |

---

## What Changed

### 1. Centralized Configuration

**Created `src/redux/services/baseConfig.js`** — single source of truth for all RTK Query instances:

```javascript
import { fetchBaseQuery } from '@reduxjs/toolkit/query'
import { API_BASE_URL, getAuthHeaders } from '../../lib/api'

export const publicBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
})

export const authedBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  credentials: 'include',
  prepareHeaders: (headers) => {
    const authHeaders = getAuthHeaders()
    Object.assign(headers, authHeaders)
    return headers
  },
})
```

### 2. Fixed `src/lib/api.js`

```javascript
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://momtaz.onrender.com'

export function serializeForm(data) {
  if (data instanceof FormData) return data        // Passthrough — browser sets boundary
  if (data instanceof URLSearchParams) return data   // Passthrough — already correct format
  if (typeof data === 'string') return data         // Already serialized
  return new URLSearchParams(                       // Convert plain object
    Object.fromEntries(
      Object.entries(data).filter(([, v]) => v != null)
    )
  ).toString()
}

export function getAuthHeaders() {
  if (typeof document === 'undefined') return {}    // SSR guard
  const token = document.cookie.match(/(?:^|;\s*)authToken=([^;]+)/)?.[1]
  const csrf = document.cookie.match(/csrftoken=([^;]+)/)?.[1]
  return { ...(token && { Authorization: `Bearer ${token}` }), ...(csrf && { 'X-CSRFToken': csrf }) }
}
```

### 3. Consolidated All API Slices

Every slice now imports from `baseConfig` instead of hardcoding:

| File | Base Query | Purpose |
|---|---|---|
| `courseAPI.js` | `publicBaseQuery` | Public course data |
| `galleryAPI.js` | `publicBaseQuery` | Public image gallery |
| `videoAPI.js` | `publicBaseQuery` | Public video lists |
| `teacherAPI.js` | `publicBaseQuery` | Public teacher data |
| `educationAPI.js` | `publicBaseQuery` | Public branch data |
| `Panel.js` | `authedBaseQuery` | User panel/score (auth required) |
| `loginAPI.js` | `authedBaseQuery` | Login mutation |
| `registerAPI.js` | `authedBaseQuery` | Register/update/profile |
| `verifyAPI.js` | `authedBaseQuery` | OTP verification |
| `refreshTokenAPI.js` | `authedBaseQuery` | Token refresh |
| `logoutAPI.js` | `authedBaseQuery` | Logout |

### 4. Added Missing `tagTypes`

Every slice now declares its tags to eliminate Redux DevTools warnings:

```javascript
export const courseAPI = createApi({
  tagTypes: ['courses'],  // ← Added
  // ...
})
```

### 5. Deleted Dead Code

Removed these files (used `@/` aliases with no `jsconfig.json`, accessed `document` server-side):

- `src/server/api/fetch.ts`
- `src/server/auth/actions.ts`
- `src/server/auth/login.ts`
- `src/server/auth/session.ts`
- `src/server/data/courses.ts`
- `src/server/data/extras.ts`
- `src/server/data/queries.ts`

---

## Environment Variables

Add to `.env.local`:

```bash
NEXT_PUBLIC_API_URL=https://momtaz.onrender.com
```

For local development, use `http://localhost:8000` (or your Django backend URL).

---

## Architecture Principles

```
Public Read-Only Data  →  RTK Query + publicBaseQuery
                          (caching, deduplication, shared state)

Auth Mutations         →  RTK Query + authedBaseQuery
                          (credentials: 'include', CSRF via headers)

Server Components      →  native fetch() directly
                          (no Redux needed for server-rendered data)

File Uploads           →  FormData passthrough (no manual Content-Type)
                          Let browser set multipart boundary
```

---

## Why This Architecture Wins

| Metric | Before | After |
|---|---|---|
| **Environment switching** | Edit 11 files | Change 1 `.env` variable |
| **SSR crashes** | `document.cookie` in endpoint defs | Guarded with `typeof document` check |
| **Auth cookies** | Not sent | `credentials: 'include'` on all auth calls |
| **FormData uploads** | Broken (wrong Content-Type) | Browser handles multipart automatically |
| **Redux DevTools noise** | 7 tag type warnings | Zero warnings |
| **Dead code** | 7 broken `src/server/` files | Deleted |
