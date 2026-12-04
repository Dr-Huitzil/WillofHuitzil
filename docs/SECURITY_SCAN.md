# Security Scan Report — Will of Huitzil

> Scan date: 2026-12-03
> Scope: Static source (`src/`, `public/`, root configs), git history/status, dependency audit (`npm audit`), and client/backend integration (`firebase.js`, `blogInteractions.js`, `netlify.toml`, `renderMarkdown.jsx`).

## Executive Summary

| Severity | Count | Summary |
|---|---|---|
| High | 2 | CSP in `netlify.toml` blocks Cloud Firestore (`*.firebaseio.com` instead of `googleapis.com`); unauthenticated Firestore writes lack repo-tracked `firestore.rules` and service-layer validation |
| Medium | 3 | 16 `npm audit` vulnerabilities (2 critical, 10 high, 4 moderate — mostly transitive/dev, plus `firebase` / `react-router`); `'unsafe-inline'` in `script-src` CSP; unvalidated `href` schemes in `renderMarkdown.jsx` |
| Low / Info | 2 | No `.env.example` documenting safe public Firebase vars; `README` / script sanitization verified clean |

**Secrets & Leak Check:** No hardcoded API keys, private keys, tokens, real internal IP addresses, or production credentials were found in `src/`, `public/`, or git history for `.env*` / `*.pem` / `*.key`.

---

## Detailed Findings

### [HIGH-01] `netlify.toml` Content-Security-Policy Blocks Cloud Firestore & Over-Permits Scripts
- **Location:** `netlify.toml` (line 18)
- **Observed configuration:**
  ```toml
  Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://*.firebaseio.com; frame-ancestors 'none';"
  ```
- **Risk & Impact:**
  1. `connect-src` only allows `'self'` and `https://*.firebaseio.com` (Firebase Realtime Database). This app uses **Cloud Firestore** (`getFirestore` in `src/services/firebase.js`), which connects to `https://firestore.googleapis.com` (and related Google Identity/Installations endpoints if Analytics/Auth are used). In production on Netlify, CSP will block all Firestore requests (`fetchComments`, `addComment`, `getPostStats`, `incrementViews`, `toggleLike`).
  2. `script-src 'self' 'unsafe-inline'` weakens XSS protection by permitting inline script execution.
- **Recommendation:**
  - Update `connect-src` to include `'self' https://firestore.googleapis.com https://*.googleapis.com` (and `https://www.google-analytics.com` if Firebase Analytics is ever enabled).
  - Test whether `index.html` requires `'unsafe-inline'` for scripts (all scripts in `index.html` are `type="application/ld+json"` and `type="module" src="/src/main.jsx"`), and remove `'unsafe-inline'` from `script-src` if Vite output works without it.

---

### [HIGH-02] Public Unauthenticated Firestore Writes Without Repo-Tracked Security Rules or Service Bounds
- **Location:** `src/services/blogInteractions.js` (lines 86–240), `src/components/sections/Blog/CommentSection/CommentSection.jsx` (lines 7, 161, 179)
- **Observed behavior:**
  - Comments, view counts, and likes are submitted anonymously without Firebase Auth or App Check (`addDoc` to `posts/{postId}/comments`, `setDoc(..., { merge: true })` on `posts/{postId}`).
  - No `firestore.rules` or `firebase.json` exists in this repository, so server-side enforcement cannot be verified from source control.
  - Client UI limits comments to `MAX_COMMENT_LENGTH = 1000` and author to `maxLength={60}` (`CommentSection.jsx`), and checks a client-side `honeypot` field (`blogInteractions.js` lines 91–94). However, `addComment()` itself does not validate string lengths, and `toggleLike()` / `incrementViews()` rely solely on `localStorage` / `sessionStorage` to prevent repeat increments.
- **Risk & Impact:**
  - If server-side Firestore Security Rules are permissive, attackers can bypass the React UI to write oversized/spam documents into `comments`, overwrite or decrement `likes` below 0, inflate `views`, or delete/modify existing comments.
- **Recommendation:**
  - Add `firestore.rules` (and `firebase.json`) to the repo to version-control rules:
    - Deny `update`/`delete` on `posts/{postId}/comments/{commentId}`; allow `create` only with strict schema validation (`keys().hasOnly(['author', 'content', 'createdAt'])`, `author is string && author.size() <= 60`, `content is string && content.size() > 0 && content.size() <= 1000`, `createdAt == request.time`).
    - Restrict `posts/{postId}` updates to only `views` or `likes` changing by `+1` (or `likes` by `±1` with `>= 0` invariant).
  - Enforce `cleanAuthor.slice(0, 60)` and `cleanContent.length <= 1000` inside `addComment()` in `blogInteractions.js` as defense-in-depth.
  - Consider enabling **Firebase App Check** (reCAPTCHA v3 / Turnstile) before high-traffic exposure.

---

### [MED-01] `npm audit` Dependency Vulnerabilities (16 Total)
- **Location:** `package.json`, `package-lock.json`
- **Observed output (`npm audit --json`):**
  - **Total:** 16 vulnerabilities (`2 critical`, `10 high`, `4 moderate`), across 287 dependencies.
  - **Direct dependencies flagged:**
    - `firebase` (`^12.18.0`): `high` via `@firebase/firestore` -> `@grpc/grpc-js <=1.13.5` (GHSA-m9gg-hp2v-232j, GHSA-f596-whhp-79r4; note `npm audit`'s suggested "fix" downgrades to `firebase@9.14.0` major—do **not** blindly run `npm audit fix --force`). Note also `@grpc/grpc-js` is primarily a Node/server-side transport rather than browser WebChannel.
    - `react-router-dom` (`^7.15.0`) / `react-router` (`7.0.0 - 7.18.4`): `high` / `moderate` (GHSA-2rq8-3rm6-2w8f, GHSA-qhgm-jj2j-75wj, GHSA-mjj8-rxh9-q8f5 — SSR/turbo-stream/meta-refresh advisories; `fixAvailable: true`).
    - `vite` (`^8.2.2`): `high` (dev server / `launch-editor` advisories affecting `<=8.2.3`; `fixAvailable: true`).
    - `eslint` (`^10.3.0`): `moderate` via `minimatch` (`fixAvailable: true`).
  - **Transitive dev/optional dependencies flagged:** `cross-spawn` (`critical`, Windows batch command injection), `websocket-driver` (`critical`), `brace-expansion` (`high`), `re2js` (`high`), `source-map-js` (`high`), `zod` (`high`), `@eslint/config-array` (`moderate`), `minimatch` (`moderate`).
- **Recommendation:**
  - Run `npm audit fix` (non-force) to update `react-router` / `react-router-dom`, `vite`, `eslint`, and patched transitive packages, then verify `npm run build` and `npm run lint`.
  - Track `firebase` minor/patch releases for `@grpc/grpc-js` updates rather than downgrading major versions.

---

### [MED-02] Unsanitized Markdown Link `href` Schemes in `renderMarkdown.jsx`
- **Location:** `src/utils/renderMarkdown.jsx` (lines 81–95)
- **Observed behavior:**
  - `[linkText](href)` renders `<a href={href} target="_blank" rel="noopener noreferrer">` without validating that `href` begins with `https://`, `http://`, `/`, `#`, or `mailto:`.
  - A comment at line 22–23 notes `text` must only come from local data files, and current data files are safe. However, if `renderMarkdown` is ever reused for user-submitted or CMS-fetched content, `javascript:` or `data:` links would become an XSS vector.
- **Recommendation:**
  - Add an explicit protocol allowlist (`/^https?:\/\/|^mailto:|^\/|^#/i`) in `parseBold()` and `resolveImageSrc()`, rejecting `javascript:` / `vbscript:` / unsafe `data:` URLs.

---

### [LOW-01] Missing `.env.example` & Local Env Documentation
- **Location:** Workspace root (`.gitignore` lines 14–16, 29–30 ignore `.env` and `.env.*` while allowing `!.env.example`)
- **Observed behavior:**
  - `src/services/firebase.js` expects 7 `VITE_FIREBASE_*` environment variables, and `.gitignore` references `!.env.example`, yet no `.env.example` exists in the repository.
  - Note: `.gitignore` also contains duplicate `.env` / `.env.*` entries (lines 14–15 and 29–30).
- **Recommendation:**
  - Create `.env.example` with empty placeholder keys (`VITE_FIREBASE_API_KEY=your_api_key_here`, etc.) so contributors know what to configure in local `.env` and Netlify environment settings without risking secret commits.

---

### [INFO-01] Secret, PII, & Script Sanitization Verification
- **PowerShell Showcase (`src/data/projectDetails/endpointScripts.js`):** Checked all 45 scripts for real IPs, internal hostnames, and credentials. Uses RFC 1918 sample ranges (`192.168.10.x`–`40.x`, `10.0.x.x`), `corp.example.com`, `portal.example.com`, `fileserver.contoso.local`, and placeholder tokens (`[INJECT_VIA_DEPLOYMENT_SHARE_OR_VAULT]`, `[INSERT_KMS_OR_MAK_PRODUCT_KEY]`). No live credentials found.
- **Git History & Working Tree:** Checked `git log --all` for `.env`, `*.pem`, `*.key`, `firestore.rules`, `firebase.json` — none have ever been committed.
- **External Links:** All external `target="_blank"` anchors verified in `Contact.jsx`, `Hero.jsx`, `ProjectCard.jsx`, `ProjectModal.jsx`, `ScriptExplorer.jsx`, `Timeline.jsx`, and `renderMarkdown.jsx` consistently use `rel="noopener noreferrer"`.
- **Headers (`netlify.toml`):** HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Frame-Options = "DENY"`, `X-Content-Type-Options = "nosniff"`, `Referrer-Policy = "strict-origin-when-cross-origin"`, `Permissions-Policy`, and `frame-ancestors 'none'` are all properly configured.
