# Next.js Migration Challenges

This document outlines the challenges encountered when upgrading to Next.js 16 (with React 19).

## Current Status

- **Next.js**: Upgraded to `^16.2.7` ✅
- **React**: Upgraded to `^19.2.7` ✅
- **Project Status**: Incomplete migration - styles and routing require fixes

---

## Major Challenges

### 1. CRA to Next.js Migration (Incomplete)

The project was originally built with **Create React App** (CRA) and had an incomplete migration attempt:

**Original CRA Structure:**
```
src/
  pages/           # Pages directory with react-router-dom
  components/
  App.js            # Main App with BrowserRouter
```

**Next.js Expected Structure:**
```
pages/             # Pages Router OR
app/               # App Router
  layout.jsx
  page.jsx
```

**Issue:** Both `app/` and `pages/` existed simultaneously, causing:
```
Error: 'pages' and 'app' directories should be under the same folder
```

---

### 2. Router Migration: react-router-dom → Next.js

**Files using `react-router-dom` that need conversion:**

| File | Issue | Solution |
|------|-------|----------|
| `pages/course/CourseDetail.jsx` | `useParams()` from react-router-dom | Use `useRouter()` from `next/router` |
| `pages/SchoolVideo/SchoolVideoIndex.jsx` | `Link` from react-router-dom | Use `Link` from `next/link` |
| `pages/learnVideo/LearnVideoIndex.jsx` | `Link` with `state` prop | Use query parameters or context |
| `pages/studentVideo/StudentVideoIndex.jsx` | `Link` with `state` prop | Use query parameters or context |
| `src/landing/Index.jsx` | `Link` from react-router-dom | Use `Link` from `next/link` |

**Example conversion:**
```jsx
// Before (CRA)
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
const { id } = useParams()
<Link to={`/courses`}>View All</Link>

// After (Next.js)
import { useRouter } from 'next/router'
import Link from 'next/link'
const { id } = useRouter().query
<Link href="/courses">View All</Link>
```

---

### 3. next.config.js Breaking Changes

**Deprecated options in Next.js 16:**

| Old | New |
|-----|-----|
| `swcMinify: true` | Removed (Turbopack default) |
| `images.domains: ['...']` | `images.remotePatterns: [{ hostname: '...' }]` |
| `webpack: (config) => ...` | `turbopack: {}` or migrate config |

**Updated next.config.js:**
```js
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'www.momtaz-academy.ir',
      pathname: '/**',
    }],
  },
  turbopack: {}, // Required for Next.js 16
}
```

---

### 4. React 19 Compatibility Issues

**Peer dependency conflicts:**

| Package | Issue |
|---------|-------|
| `@reduxjs/toolkit@^1.9.7` | Requires React ^16.9.0 || ^17 || ^18 |
| `react-redux@^8.1.3` | Requires React ^16.8 || ^17 || ^18 |
| `react-reveal@^1.2.2` | Requires React ^15.3 || ^16.0.0 |
| `@mui/material@^5.15.11` | May have compatibility issues |

**Solution:** Use `--legacy-peer-deps` flag during npm install.

---

### 5. ESLint Configuration

**ESLint v10 required for Next.js 16:**

```js
// Old (ESLint 8)
"eslint": "^8.0.0"

// New (ESLint 10 for Next.js 16)
"eslint": "^10.0.0"
```

---

### 6. File Structure and Import Paths

**Import path issues after moving pages:**

```jsx
// Before: src/landing/Index.jsx importing from ../pages/
import CourseListIndex from "../pages/course/CourseListIndex"  // ❌ Wrong path

// After: pages moved to root, src/landing/Index.jsx needs ../../pages/
import CourseListIndex from "../../pages/course/CourseListIndex" // ✅ Correct path
```

**Component location changes:**
```jsx
// Before (CRA-style)
import Gallery from "./Gallery"           // In same folder
import Info from "./Info"

// After (Next.js)
import Gallery from "../components/Gallery"  // In src/components/
import Info from "../components/Info"
```

---

### 7. State Management with react-router state

**Non-serializable state issue:**

```jsx
// CRA allows state in Link
<Link to="/video/school" state={{ videos: data }} />

// Next.js Link requires different approach
// Option 1: URL query parameters
<Link href={{ pathname: "/video/school", query: { data: JSON.stringify(videos) } }} />

// Option 2: Use Context or Redux for state passing
```

---

## Steps to Complete Migration

1. **Fix all react-router-dom imports** - Replace with Next.js equivalents
2. **Remove react-router-dom dependency** - Clean up unused package
3. **Test styles** - Ensure Tailwind CSS works with Turbopack
4. **Update API service imports** - Fix paths in pages components
5. **Run build** - Verify production build works

---

## Commands Used

```bash
# Upgrade packages
npm install next@latest react@latest react-dom@latest --legacy-peer-deps

# Update eslint
npm install eslint-config-next@latest --legacy-peer-deps
```

---

**Note:** This migration requires significant code changes. Consider using the official [Next.js migration guide](https://nextjs.org/docs/app/building-your-application/upgrading) for a complete migration path.