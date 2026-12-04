# Functionality & Code Quality Scan Report — Will of Huitzil

> Scan date: 2026-12-03
> Commands run: `npm run lint`, `npm run build`, static code review across `src/` and `public/`.

## Executive Summary

| Check | Status | Details |
|---|---|---|
| `npm run build` | **PASS (with warning)** | Built `dist/` in 2.46s (2247 modules). Single JS chunk is `1,829.37 kB` (`520.43 kB` gzip), triggering Vite's >500 kB chunk warning. |
| `npm run lint` | **FAIL (46 errors)** | 46 ESLint errors (0 warnings): 11 `react-hooks/rules-of-hooks`, 4 `react-hooks/set-state-in-effect`, 30 `no-unused-vars`, 1 `no-useless-assignment`. |
| Production Firebase | **BROKEN ON NETLIFY** | `netlify.toml` CSP `connect-src` omits `https://firestore.googleapis.com` (see Security Scan `[HIGH-01]`). |
| Routing & UX | **GAPS FOUND** | Missing catch-all 404 route; keyboard accessibility gaps on clickable cards/table rows; unguarded `localStorage` calls. |

---

## 1. Critical & High-Impact Functional Findings

### [FUNC-01] Conditional React Hook Calls (`react-hooks/rules-of-hooks` — 11 Errors)
Calling hooks after an early `if (...) return null;` violates the Rules of Hooks and can throw runtime React crashes ("Rendered more hooks than during the previous render") if props change from falsy/empty to truthy while mounted, as well as breaking React Compiler optimization.

Affected files:
1. `src/components/sections/Projects/ScriptExplorer/ScriptExplorer.jsx`: Early return on line 21 (`if (!scripts || scripts.length === 0) return null;`) precedes 4 `useState` calls (lines 23–26) and 4 `useMemo` calls (lines 29, 46, 67, 71).
2. `src/components/sections/Projects/ProjectModal.jsx`: Early return on line 15 (`if (!project) return null;`) precedes `useCallback` (line 17).
3. `src/components/sections/Timeline/ExperienceModal.jsx`: Early return on line 12 (`if (!experience) return null;`) precedes `useCallback` (line 14).
4. `src/components/sections/Blog/BlogModal.jsx`: Early return on line 101 (`if (!post) return null;`) precedes `useCallback` (line 103).

**Fix:** Move all hooks above any conditional `return null;` guard in each component.

---

### [FUNC-02] Synchronous `setState` in `useEffect` (`react-hooks/set-state-in-effect` — 4 Errors)
ESLint 10 + `eslint-plugin-react-hooks` v7 flags synchronous `setState` calls inside `useEffect` bodies:
1. `src/components/sections/Blog/BlogModal.jsx` (line 26): `setIsExpanded(true)` on `post?.id` change. Better handled by passing `key={selectedPost.id}` to `<BlogModal>` at the call sites (`BlogSection.jsx`, `BlogPage.jsx`) so modal state resets cleanly on post switch.
2. `src/components/sections/Blog/BlogModal.jsx` (line 44): `setIsLiked(checkIsLiked(post.id))` synchronously before async `initStats()`. Can be initialized directly in `useState(() => checkIsLiked(post?.id))` (paired with `key={post.id}`) or inside the async function.
3. `src/components/sections/Blog/CommentSection/CommentSection.jsx` (line 39): `loadComments()` invokes `setLoading(true)` synchronously inside `useEffect`.
4. `src/pages/BlogPage.jsx` (line 59): `setSelectedPost(matched)` in `useEffect` syncing with `slug` URL param. Since `slug` comes from `useParams()`, `selectedPost` can be derived directly with `useMemo` from `slug` (with an effect only for redirecting invalid slugs via `navigate('/blog', { replace: true })`).

---

### [FUNC-03] Production CSP Blocks Firestore Blog Interactions
- `netlify.toml` sets `connect-src 'self' https://*.firebaseio.com;` instead of `https://firestore.googleapis.com` / `https://*.googleapis.com`.
- In local dev (`vite`), `netlify.toml` headers are not applied, so Firestore appears to work locally while silently failing in production on Netlify (falling back to `localStorage` or throwing on `addComment`).

---

### [FUNC-04] Missing Catch-All Route (`404` / Unknown Paths)
- **Location:** `src/App.jsx` (lines 30–70), `public/_redirects`, `netlify.toml`
- `netlify.toml` and `public/_redirects` rewrite `/*` -> `/index.html` (`200`), so any unknown URL (e.g., `/about`, `/nonexistent`) loads the SPA, renders `<Navbar />`, and matches zero `<Route>` entries in `<Routes>`, leaving a blank page.
- **Fix:** Add `<Route path="*" element={<Navigate to="/" replace />} />` or a themed Solarpunk 404 component.

---

### [FUNC-05] Large Production JS Bundle (`1,829.37 kB` / `520.43 kB` gzip)
- **Location:** `vite.config.js`, `src/App.jsx`, `src/data/projectDetails/endpointScripts.js`
- `vite build` outputs a single JS bundle (`1,829.37 kB`) with no code splitting. Heavy dependencies (`firebase`, `framer-motion`, `endpointScripts.js` containing 45 full script strings, and `BlogPage`) are loaded eagerly on the `/` landing page.
- **Fix:**
  - Lazy-load `BlogPage` (`React.lazy` + `Suspense`) and optionally `ScriptExplorer` / `endpointScripts`.
  - Configure `build.rolldownOptions.output.codeSplitting` (or `manualChunks`) in `vite.config.js` to separate `firebase`, `framer-motion`, and `react-router-dom`.

---

## 2. Medium & Low Functional / Quality Findings

### [FUNC-06] Lint Noise: Unused Imports & Dead Assignment (31 Errors)
- **Unused `React` default imports (`no-unused-vars`):** 28 files still have `import React ... from 'react'` without referencing `React` directly (Vite uses the automatic JSX runtime).
- **Other unused imports:** `FileText` in `BlogModal.jsx` (line 4), `Briefcase` in `ExperienceModal.jsx` (line 4).
- **Useless assignment (`no-useless-assignment`):** `let increment = 0;` in `src/components/ui/LoadingScreen/LoadingScreen.jsx` (line 20) — `increment` is immediately reassigned in every `if/else` branch; can be declared as `let increment;`.

### [FUNC-07] Unguarded Web Storage Calls in `blogInteractions.js`
- **Location:** `src/services/blogInteractions.js`
- `fetchComments` and `getPostStats` wrap `localStorage` access in `try/catch`, whereas `addComment` (line 130), `incrementViews` (lines 172, 176, 191), `checkIsLiked` (line 199), and `toggleLike` (lines 213, 215, 235) access `localStorage` / `sessionStorage` without `try/catch`. If storage is blocked or quota-exceeded, these functions throw uncaught errors.
- Also in `toggleLike`, `localStorage.setItem` / `removeItem` runs before Firestore succeeds, and if Firestore fails it falls back to `localStorage`, causing client state and server state to diverge.

### [FUNC-08] Accessibility & Keyboard Navigation Gaps
- `src/components/sections/Blog/BlogCard.jsx` (line 7): Has `role="button" tabIndex={0}` and `onClick`, but lacks `onKeyDown` (`Enter` / `Space` handling).
- `src/components/sections/Projects/ProjectCard.jsx` (line 9), `src/components/sections/Timeline/TimelineItem.jsx` (line 8), `src/components/sections/Timeline/QualificationItem.jsx` (line 11), and `src/components/sections/CurrentWork/CurrentWork.jsx` (lines 106–110 `<tr>`, lines 138–142 mobile card): Interactive clickable elements use `<div>` / `<tr>` with `onClick` and no `role`, `tabIndex`, or keyboard handler.
- `src/components/ui/ModalShell/ModalShell.jsx` & `ImageModal.jsx`: Support `Escape` key and `aria-modal="true"`, but do not trap Tab focus inside the open modal or restore focus to the trigger element on close.
- `src/components/layout/Navbar/Navbar.jsx`:
  - Line 82 uses `<a href="#main">` while `Hero.jsx` uses `id="home"` (clicks work via `scrollToTarget('main')` special-casing `window.scrollTo({ top: 0 })`, but hash anchor `#main` doesn't match an element).
  - Lines 25–29 use a hard-coded `setTimeout(..., 100)` when navigating from `/blog` to `/` before scrolling to section IDs.
  - Lines 11–17 set `document.body.style.overflow = ''` on initial mount when `isOpen` is `false`, racing with `LoadingScreen.jsx` (which sets `document.body.style.overflow = 'hidden'`).

### [FUNC-09] Unused / Leftover Assets & Data Files
- `src/data/experienceDetails/starphyreDetails.js` and `src/data/experienceDetails/starphyreLong.js`: Leftover after commit `1f22bc7` replaced Starphyre with Mann Packing; neither file is imported anywhere.
- `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, and `src/data/certs/Security+.pdf`: Not referenced in any `src/` file (`Security+.png` is used instead of the PDF).
- `public/textures/feathers-and-scales.webp`: Actively referenced in `src/index.css` (`--bg-texture-url`).

### [FUNC-10] `BlogSection.jsx` and `BlogPage.jsx` Date Tie-Breaker Consistency
- `BlogSection.jsx` (line 20) sorts by `timeB - timeA || (b.id - a.id)`, whereas `BlogPage.jsx` (line 121) sorts only by `parseDate(b.date) - parseDate(a.date)`. Adding `|| (b.id - a.id)` to `BlogPage.jsx` ensures deterministic ordering when two posts share a date (e.g., posts 10 and 11 are both `'October 20, 2026'`).
- In `BlogModal.jsx` (line 53): `Math.max(stats.views || 0, parsedStatic)` is used. Once Firestore views exceed the static seed value, live views take over, though static seed views are not automatically added to new Firestore increments.
