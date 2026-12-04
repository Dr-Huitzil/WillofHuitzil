# Architecture Overview — Will of Huitzil

> Generated from repository scan on 2026-12-03. Reflects the actual codebase in `src/`, `public/`, and root configuration files.

## 1. Purpose & Stack

**Will of Huitzil** is a personal engineering portfolio, interactive project/experience archive, ticketing console, and blog platform for Ivan Alier-Reyes.

| Layer | Technology | Version (`package.json`) | Notes |
|---|---|---|---|
| UI Framework | React | `^19.2.8` | React Compiler enabled via `babel-plugin-react-compiler` (`^1.0.0`) |
| Bundler | Vite | `^8.2.2` | `@vitejs/plugin-react` (`^6.0.1`), `@rolldown/plugin-babel` (`^0.2.3`), `@` alias -> `./src` |
| Routing | React Router | `^7.15.0` | Client-side `BrowserRouter` with Netlify SPA fallback |
| Backend / CMS | Firebase | `^12.18.0` | Cloud Firestore used for blog views, likes, and guest comments (falls back to `localStorage` if unconfigured) |
| Icons | Lucide React | `^1.14.0` | Standard iconography across sections and modals |
| Animations | Framer Motion | `^12.38.0` | Used in `LoadingScreen` progress bar |
| Hosting | Netlify | — | Configured via `netlify.toml` and `public/_redirects` |

---

## 2. Entry Points & Routing

- `index.html`: Sets document metadata, JSON-LD `Person` structured data, Google Fonts (`Fira Code`, `Inter`, `Playfair Display`), and `#root` with an initial dark `#080d08` loading overlay (`body.is-loading`).
- `src/main.jsx`: Imports `src/styles/variables.css`, `src/index.css`, and mounts `<App />` inside `<StrictMode>` and `<BrowserRouter>`.
- `src/App.jsx`:
  - Renders `<LoadingScreen />` on initial load (`isLoading` state) and persistent `<Navbar />`.
  - Routes:
    - `/` — Full portfolio HUD (`Hero`, `Projects`, `CurrentWork`, `BlogSection`, `Timeline`, `Socials`, `Contact`, `Footer`).
    - `/blog` — Full searchable/filterable/sortable article archive (`BlogPage`, `Footer`).
    - `/blog/:slug` — Deep-links directly to a blog post modal in `BlogPage` (supports `post.slug` and `post.aliases`).

---

## 3. Directory Structure

```text
WillofHuitzil/
├── public/                     # Static assets copied to dist/ (logos, icons, textures, robots.txt, _redirects)
├── src/
│   ├── assets/                 # Bundled project previews, SVGs, and legacy Vite/React assets
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   ├── sections/           # Hero, Projects (+ ScriptExplorer), CurrentWork, Blog (+ CommentSection), Timeline, Socials, Contact
│   │   └── ui/                 # ModalShell, ImageModal, ExpandableImage, DropdownSelect, LoadingScreen, ProficiencyPill, SectionHeader
│   ├── data/                   # Static content modules (portfolioData.js, blogData.js, tickets.js)
│   │   ├── blogPosts/          # 13 markdown-formatted blog entry modules + blogImages/
│   │   ├── certs/              # Security+ certificate PDF & PNG
│   │   ├── experienceDetails/  # Short/long experience case studies
│   │   ├── projectDetails/     # Project deep-dive markdown + endpointScripts.js (45 sanitized scripts)
│   │   └── resume/             # IvanAlier-Reyes(Resume).pdf
│   ├── hooks/                  # useBodyScrollLock.js, useEscapeKey.js
│   ├── pages/                  # BlogPage.jsx
│   ├── services/               # firebase.js, blogInteractions.js
│   ├── styles/                 # variables.css (opacity & modal design tokens)
│   └── utils/                  # renderMarkdown.jsx, getStatusStyle.jsx
├── eslint.config.js            # ESLint 10 flat config (js, react-hooks, react-refresh)
├── netlify.toml                # Build command, SPA redirect, security & cache headers
├── vite.config.js              # Vite + React Compiler + `@` path alias
├── GEMINI.md                   # Local agent guidelines (gitignored)
└── README.md                   # Project overview (note: currently out of sync with src/data/)
```

---

## 4. Data & Content Architecture

All portfolio content is statically bundled via ES modules rather than fetched from a CMS:
- `src/data/portfolioData.js`: Profile links/bio, 5 featured projects (`Mind Melt`, `Este Cosmos (Web)`, `Humble-Mumble`, `Endpoint Automation Toolkit`, `FRC Team 7777 Robotics`), 3 work experience items (`Clinica De Salud del Valle de Salinas`, `PRO*ACT`, `Mann's Fresh Vegetables`), 4 education entries, 1 certification (`CompTIA Security+`), 11 proficiencies, and 1 publication.
- `src/data/socialData.js`: Curated profile metadata and latest 9 items for Instagram (`@prof.quetzal`) and YouTube (`@Dr.Huitzil`), rendered in the inline expandable `Socials` section.
- `src/data/projectDetails/endpointScripts.js`: Contains 45 sanitized PowerShell/XML/JSON scripts rendered inside `ScriptExplorer.jsx` when viewing the `Endpoint Automation Toolkit` modal.
- `src/data/tickets.js`: 10 sprint/project tickets (`SR-00001` through `SR-00012`) rendered in `CurrentWork.jsx` and `TicketModal.jsx`.
- `src/data/blogData.js`: 13 blog entries (`id: 1`–`13`) with metadata (`slug`, `aliases`, `tags`, `date`, `readTime`, static fallback `views`) and markdown body imports from `src/data/blogPosts/`.
- `src/utils/renderMarkdown.jsx`: Custom lightweight Markdown-to-JSX parser supporting headings (`h1`–`h4`), fenced code blocks, tables, lists, `[text](url)` links, images (eagerly resolved from `src/data/blogPosts/blogImages/` via `import.meta.glob`), and custom `:::palette` / `:::typography` blocks.

---

## 5. Firebase & Persistence Layer

- `src/services/firebase.js`: Reads `VITE_FIREBASE_*` environment variables (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`, `measurementId`). Sets `isFirebaseConfigured = true` when `apiKey` and `projectId` are present and not `'your_api_key_here'`.
- `src/services/blogInteractions.js`:
  - `fetchComments(postId)` / `addComment(postId, { author, content, honeypot })` -> Firestore `posts/{postId}/comments` (ordered by `createdAt desc`) or `localStorage` key `local_comments_{postId}`.
  - `getPostStats(postId)` / `incrementViews(postId)` / `toggleLike(postId)` -> Firestore `posts/{postId}` (`views`, `likes` via atomic `increment()`) or `localStorage` key `local_stats_{postId}`, with `sessionStorage` (`viewed_post_{postId}`) and `localStorage` (`liked_post_{postId}`) client guards.

---

## 6. Styling System

- `src/index.css` defines the core Solarpunk/Bio-Terminal palette (`--bg-deep`, `--bg-card`, `--text-serif-cream`, `--text-sans-slate`, `--accent-teal-bright`, etc.), glassmorphism utilities (`.hud-surface`), chamfer `clip-path` tokens (`--clip-chamfer`), z-index layers, and ambient background texture (`/textures/feathers-and-scales.webp`).
- `src/styles/variables.css` provides opacity variants (`--teal-dim-*`, `--black-dim-*`, `--yellow-dim-*`, etc.) and shared modal tokens.
- Each component pairs with a co-located `*.module.css` file.

---

## 7. Documentation Drift Note

`README.md` currently describes older/concept project names (*Verdant Odo*, *Autonomous Smart Planter Grid*) and omits current projects (`Mind Melt`, `Este Cosmos`, `Humble-Mumble`, `Endpoint Automation Toolkit`, `FRC Team 7777 Robotics`), the blog/Firebase comment system, and Netlify hosting configuration. See `docs/TODO.md` for alignment tasks.
