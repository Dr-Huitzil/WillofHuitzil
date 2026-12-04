# Project Remediation & Engineering Backlog — Will of Huitzil

> Prioritized action items from the 2026-12-03 security and functionality scans.

## P0 — Blockers & Critical Fixes

- [x] **Fix Netlify CSP for Cloud Firestore (`netlify.toml`)**
  - Added `https://firestore.googleapis.com` and `https://*.googleapis.com` to `connect-src` (and `https://i.ytimg.com` to `img-src`) in `netlify.toml`.
  - Removed `'unsafe-inline'` from `script-src` after verifying `dist/index.html` emits no inline JS scripts.
- [x] **Fix React `rules-of-hooks` violations (4 files, 11 errors)**
  - `src/components/sections/Projects/ScriptExplorer/ScriptExplorer.jsx` — moved `useState` and `useMemo` hooks above the early return guard.
  - `src/components/sections/Projects/ProjectModal.jsx` — moved `useCallback` above `if (!project) return null;`.
  - `src/components/sections/Timeline/ExperienceModal.jsx` — moved `useCallback` above `if (!experience) return null;`.
  - `src/components/sections/Blog/BlogModal.jsx` — moved `useCallback` above `if (!post) return null;`.
- [x] **Version-control Firestore Security Rules (`firestore.rules`)**
  - Added `firestore.rules` and `firebase.json` enforcing strict schema, string length caps (`author <= 60`, `content <= 1000`), immutable comments (create-only, no update/delete), and bounded `views`/`likes` increments. *(Note: deploy to your Firebase project via `firebase deploy --only firestore:rules`.)*

---

## P1 — High Priority (Lint Cleanliness, Security Hygiene, Routing)

- [ ] **Resolve `react-hooks/set-state-in-effect` errors (4 errors)**
  - `src/pages/BlogPage.jsx`: Derive `selectedPost` with `useMemo` from URL `slug`, keeping `useEffect` solely for invalid-slug redirect.
  - `src/components/sections/Blog/BlogModal.jsx`: Key `<BlogModal key={selectedPost.id} ... />` in `BlogSection.jsx` and `BlogPage.jsx` so `isExpanded` and `isLiked` initialize cleanly without synchronous `setState` in `useEffect`.
  - `src/components/sections/Blog/CommentSection/CommentSection.jsx`: Refactor `loadComments` effect to manage `loading` asynchronously/cleanly without triggering `set-state-in-effect`.
- [ ] **Clear remaining ESLint errors (31 errors) so `npm run lint` passes**
  - Remove unused `React` default imports across 28 files (keep `React` only where `React.isValidElement` / `React.cloneElement` is used, e.g. `ModalShell.jsx`).
  - Remove unused `FileText` (`BlogModal.jsx`) and `Briefcase` (`ExperienceModal.jsx`).
  - Simplify `let increment;` in `src/components/ui/LoadingScreen/LoadingScreen.jsx` (line 20).
- [ ] **Patch dependency vulnerabilities**
  - Run `npm audit fix` (without `--force`) to update `react-router` / `react-router-dom`, `vite`, `eslint`, and patched transitive packages, then re-verify `npm run build` and `npm run lint`.
- [ ] **Add URL protocol validation in `renderMarkdown.jsx`**
  - Restrict `[text](href)` and image `src` values to safe schemes (`https:`, `http:`, `mailto:`, relative `/`, `#`).
- [ ] **Add catch-all 404 route in `src/App.jsx`**
  - Handle unknown paths cleanly (`<Route path="*" ... />`) instead of rendering an empty shell.

---

## P2 — Medium Priority (Performance, Resilience, Accessibility)

- [ ] **Code-split heavy routes and data (`vite.config.js`, `src/App.jsx`)**
  - Lazy-load `BlogPage` (and optionally `ScriptExplorer` / `endpointScripts`) and configure vendor chunking to bring the main JS bundle (`1,829 kB`) below Vite's 500 kB warning threshold.
- [ ] **Harden `src/services/blogInteractions.js`**
  - Wrap all `localStorage` / `sessionStorage` calls in safe helper wrappers with `try/catch`.
  - Enforce `MAX_COMMENT_LENGTH` (1000) and author max length (60) in `addComment()` before Firestore writes.
  - Roll back optimistic `localStorage` like state if a Firestore write fails (when Firebase is active).
- [ ] **Fix `Navbar.jsx` scroll-lock & anchor behavior**
  - Only modify `document.body.style.overflow` when `isOpen` is `true` (and restore on cleanup) so it doesn't clobber `LoadingScreen` on initial mount.
  - Align `href="#main"` vs `id="home"` in `Hero.jsx` and replace the brittle `100ms` timeout on cross-route hash navigation.
- [ ] **Improve keyboard & modal accessibility (WCAG AA)**
  - Add `onKeyDown` (`Enter`/`Space`), `role="button"`, and `tabIndex={0}` to clickable cards/rows (`BlogCard`, `ProjectCard`, `TimelineItem`, `QualificationItem`, `CurrentWork`).
  - Add focus restoration (and optional focus trap) to `ModalShell` and `ImageModal`.
- [ ] **Add `.env.example` & deduplicate `.gitignore`**
  - Create `.env.example` documenting `VITE_FIREBASE_*` variables and remove duplicate `.env` lines in `.gitignore`.

---

## P3 — Cleanup & Documentation Sync

- [ ] **Update `README.md`**
  - Replace outdated project references (*Verdant Odo*, *Autonomous Smart Planter Grid*) with the current portfolio projects, blog/Firebase architecture, Netlify deployment, and verification commands.
- [ ] **Remove unused leftover files (after user confirmation)**
  - `src/data/experienceDetails/starphyreDetails.js` & `starphyreLong.js`
  - Unused starter/legacy assets (`src/assets/react.svg`, `src/assets/vite.svg`, `src/assets/hero.png`, `src/data/certs/Security+.pdf` if superseded by `Security+.png`).
- [ ] **Standardize date tie-breaker sorting in `BlogPage.jsx`**
  - Match `BlogSection.jsx` (`|| (b.id - a.id)`) for deterministic ordering of same-day posts.
