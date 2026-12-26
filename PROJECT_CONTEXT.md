# Project Context & Technical Architecture: Ayesh Madhuranga Portfolio

> **Purpose:** This document is a complete, ground-truth reference of the repository's structure, architecture, data, styling, APIs, CI/CD, and known technical debt. It is designed to give any developer or AI coding agent full context before making edits.

---

## 1. Executive Summary & Project Identity

| Attribute | Value |
| :--- | :--- |
| **Owner / Subject** | Ayesh Madhuranga (`DevAyesh`) — Software Engineer & Full Stack Developer (Colombo, Sri Lanka) |
| **Repository** | `https://github.com/DevAyesh/nextjs-portfolio.git` |
| **Git Branches** | Active: `main` · Other local/remote branches: `dev`, `2.0` |
| **Production Fallback URL** | `https://portfolio-six-sand-83.vercel.app` (overridable via `NEXT_PUBLIC_SITE_URL`) |
| **Package Name / Version** | `temp_app` @ `0.1.0` (`private: true`) |
| **Framework & Runtime** | Next.js `16.0.7` (App Router, JavaScript — no TypeScript) · React `19.2.0` · Node `22` (in CI) |
| **Architecture Style** | Single-page client-rendered landing page (`app/page.js`) with modular UI components (`app/components/`), centralized skills data (`skillsData.js`), one App Router SMTP API route (`app/api/contact/route.js`), a monolithic global stylesheet (`app/globals.css`), and external CDN assets (Bootstrap 5.3.2, Font Awesome 6.5.0, Google Fonts, Particles.js 2.0.0) |
| **Lint Status (Baseline)** | `npm run lint` exits `0` with **0 errors, 5 warnings** (1 custom font warning in `app/layout.js:85`, 4 `<img>` warnings in `app/page.js:472,502,636,650`) |

---

## 2. Complete Directory & File Structure

### Directory Tree

```text
.
├── .github/
│   ├── dependabot.yml                 # Weekly npm & GitHub Actions update rules
│   └── workflows/
│       └── ci.yml                     # Lint/Build, Dependency Review, Gitleaks secret scan
├── _legacy/                           # Empty directory (retained from old static prototype)
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.js               # POST /api/contact (Nodemailer SMTP + rate limit + auto-reply)
│   ├── components/
│   │   ├── BlogNavButton.js           # Outlined pill link to Medium blog
│   │   ├── Preloader.css              # Minimalist luxury preloader styles & curtain animation
│   │   ├── Preloader.js               # Greeting-cycling preloader with progress counter
│   │   ├── skillsData.js              # Single source of truth for TechStack skills & categories
│   │   ├── StructuredData.js          # JSON-LD @graph (Person, WebSite, ProfilePage)
│   │   ├── TechStack.js               # Interactive Skills section (Core Strip, Bento Grid, Marquee)
│   │   ├── VariableProximity.css      # Roboto Flex import + sr-only class
│   │   └── VariableProximity.js       # Cursor-reactive variable-font heading component
│   ├── favicon.ico                    # Site favicon (25,931 bytes)
│   ├── globals.css                    # Master stylesheet (3,257 lines — active + legacy CSS)
│   ├── layout.js                      # RootLayout, SEO Metadata API, CDN CSS/JS, StructuredData
│   ├── page.js                        # Main SPA landing page (846 lines, "use client")
│   ├── robots.js                      # Dynamic /robots.txt generator
│   └── sitemap.js                     # Dynamic /sitemap.xml generator
├── public/
│   ├── images/                        # 18 PNG assets (profile, OG, project screenshots/AWS diagrams)
│   ├── globe.svg                      # Default Next.js starter SVG (unused)
│   ├── google2eb5ad3c5bcd2b20.html    # Google Search Console ownership verification file
│   └── next.svg                       # Default Next.js starter SVG (unused)
├── .env.local                         # Local SMTP environment variables (gitignored)
├── .gitignore                         # Ignores node_modules, .next, .env*, .vercel, recordings, etc.
├── eslint.config.mjs                  # ESLint 9 flat config extending eslint-config-next/core-web-vitals
├── jsconfig.json                      # Path alias: "@/*" -> "./*"
├── next.config.mjs                    # Security response headers for "/(.*)"
├── package.json                       # Dependencies and npm scripts
├── package-lock.json                  # Lockfile (214,835 bytes)
└── README.md                          # Project README (note: partially outdated)
```

### File Inventory & Responsibilities

| File | Lines | Size (Bytes) | Responsibility |
| :--- | :---: | :---: | :--- |
| `app/layout.js` | 96 | 3,373 | Root HTML shell, Next.js `metadata` (OpenGraph, Twitter, robots, Google verification), loads Bootstrap 5.3.2 CSS/JS, Font Awesome 6.5.0 CSS, Google Fonts (`Inter`, `JetBrains Mono`), `particles.js` 2.0.0 (`afterInteractive`), and `<StructuredData />`. |
| `app/page.js` | 846 | 42,091 | `"use client"` SPA monolith. Renders `<Preloader />`, sticky `<nav>`, `#home` Hero (Particles + typing rotator + CTAs + social links), `#about` (profile card, bio, academic timeline, 4-step work process), `<TechStack />` (`#skills`), `#projects` (6 project cards with Bootstrap carousels), `#contact` (form + direct links), `<footer>`, and Back-to-Top button. |
| `app/globals.css` | 3,257 | 67,090 | Master global CSS: Bootstrap variable overrides, navbar & mobile drawer, hero & caret, about/timeline/process, `ts-*` and `ts2-*` TechStack styles, project cards, contact cards, `.reveal` scroll transitions, plus ~1,200+ lines of dead legacy styles. |
| `app/api/contact/route.js` | 155 | 6,187 | `POST /api/contact` serverless route handler. Enforces IP rate limiting, honeypot check, field/length/email validation, CRLF sanitization, SMTP owner notification via `nodemailer`, and isolated HTML-escaped auto-reply. |
| `app/robots.js` | 14 | 315 | Generates `/robots.txt`: allows `/`, disallows `/api/`, links `${siteUrl}/sitemap.xml`. |
| `app/sitemap.js` | 12 | 284 | Generates `/sitemap.xml` with single root URL (`weekly`, priority `1.0`). |
| `app/components/TechStack.js` | 435 | 17,799 | `"use client"` skills showcase: 6-card Core Strip, ARIA `tablist` filter tabs with keyboard navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`), Framer Motion `AnimatePresence` Bento Grid, section & per-card cursor spotlights, Anime.js IntersectionObserver reveal, Currently Learning row, and dual-track DevOps marquee (with reduced-motion grid fallback). |
| `app/components/skillsData.js` | 328 | 9,249 | Single source of truth exporting `skills` (28 items), `learningSkills` (3 items), `FILTER_TABS` (5 tabs), `BENTO_SIZE`, and `coreSkills` (6 featured items). |
| `app/components/Preloader.js` | 119 | 3,438 | `"use client"` full-screen overlay cycling 5 greetings every `280ms` while counting `0→100%` (`24ms` interval), locking body scroll, supporting click/`Escape` skip, and exiting via `0.8s` upward curtain slide. |
| `app/components/Preloader.css` | 183 | 4,137 | Styles for `.preloader-root`, ambient amber glow, pulsing status dot, progress bar, tabular-nums counter, and `.is-exiting` curtain transform. |
| `app/components/VariableProximity.js` | 186 | 5,746 | `"use client"`-compatible interactive typography component splitting labels into `<motion.span>` letters and interpolating `fontVariationSettings` (`wght`, `opsz`) via `requestAnimationFrame` on mouse/touch proximity. |
| `app/components/VariableProximity.css` | 19 | 374 | Imports `Roboto Flex` (`opsz` 8..144, `wght` 100..1000) from Google Fonts and defines `.variable-proximity` and `.sr-only`. |
| `app/components/StructuredData.js` | 85 | 2,465 | Server-compatible component injecting JSON-LD `<script type="application/ld+json">` with `@graph` containing `Person`, `WebSite`, and `ProfilePage` schemas. |
| `app/components/BlogNavButton.js` | 14 | 233 | `"use client"` outlined pill anchor (`className="blog-nav-btn"`) opening Medium blog in a new tab. |
| `next.config.mjs` | 18 | 516 | Configures HTTP security headers on `/(.*)`. |
| `eslint.config.mjs` | 17 | 435 | ESLint 9 config extending `eslint-config-next/core-web-vitals`; ignores `.next/**`, `out/**`, `build/**`, `next-env.d.ts`, `_legacy/**`. |
| `jsconfig.json` | 7 | 73 | Defines path alias `@/*` → `./*` (currently unused in imports; files use relative paths). |
| `.github/workflows/ci.yml` | 81 | 1,983 | GitHub Actions CI for `main` & `dev` (`lint-and-build`, `dependency-review` on PRs, `secret-scan` via Gitleaks). |
| `.github/dependabot.yml` | 33 | 693 | Weekly dependency PRs for `npm` (grouped `react-and-next` and `minor-and-patch`) and `github-actions`. |
| `README.md` | 70 | 2,626 | Setup & SMTP guide (contains outdated references to removed files `TechOrbit.js`, `TechTree.js`, `globals-fixed.css`, `page.module.css`). |

---

## 3. Tech Stack & Dependency Audit

### NPM Dependencies (`package.json`)

| Package | Version | Role & Usage Status |
| :--- | :--- | :--- |
| `next` | `16.0.7` | Core framework (App Router, Metadata API, Route Handlers, `robots.js`, `sitemap.js`). |
| `react` / `react-dom` | `19.2.0` | UI runtime (uses React 19 hooks including `useSyncExternalStore`, `useId`). |
| `animejs` | `^4.3.6` | Dynamically imported (`import('animejs')`) for Hero entrance timeline (`createTimeline`), Project cards stagger (`animate`, `stagger`), and `TechStack` scroll reveal (`animate`, `stagger`). |
| `framer-motion` | `^12.23.25` | Used in `TechStack.js` (`motion.div`, `AnimatePresence` with `mode="popLayout"`) and `VariableProximity.js` (`motion.span`). |
| `motion` | `^12.23.26` | **UNUSED DUPLICATE.** Installed alongside `framer-motion` (`12.23.25`) but never imported anywhere in `app/`. |
| `hamburger-react` | `^2.5.2` | `Squash as Hamburger` used inside the Bootstrap navbar toggler in `app/page.js:392`. |
| `nodemailer` | `^7.0.12` | SMTP client used in `app/api/contact/route.js` for owner notifications and sender auto-replies. |
| `ogl` | `^1.0.11` | **UNUSED.** WebGL library installed in `package.json`, never imported anywhere in `app/`. |
| `react-icons` | `^5.5.0` | Icon sets (`fa`, `si`, `io`) used in `skillsData.js`, `TechStack.js`, and `app/page.js`. |
| `eslint` | `^9` | DevDependency — linting CLI. |
| `eslint-config-next` | `16.0.7` | DevDependency — Next.js Core Web Vitals lint rules. |

### External CDN Dependencies

| Asset | Version / Source | Loaded In | Purpose |
| :--- | :--- | :--- | :--- |
| Bootstrap CSS & JS Bundle | `5.3.2` (jsDelivr CDN) | `app/layout.js:83, 90` | Grid system (`container`, `row`, `col-*`), utility classes, fixed navbar collapse (`data-bs-toggle="collapse"`), and project card carousels (`data-bs-ride="carousel"`). JS loaded `afterInteractive`. |
| Font Awesome CSS | `6.5.0` (cdnjs) | `app/layout.js:84` | Social icons (`fab`), UI icons (`fas`) in Hero, About, Projects, Contact, and Back-to-Top button. |
| Google Fonts (`Inter`, `JetBrains Mono`) | Google Fonts API | `app/layout.js:85` | `Inter` (weights 300–900) and `JetBrains Mono` (400, 500) used primarily in `Preloader.css`. |
| Google Fonts (`Roboto Flex`) | Google Fonts API | `app/components/VariableProximity.css:1` | Variable font (`opsz` 8..144, `wght` 100..1000) powering cursor-reactive headings. |
| `particles.js` | `2.0.0` (jsDelivr CDN) | `app/layout.js:91` | Loaded `afterInteractive`; initializes `#particles-js` canvas in Hero (`app/page.js:131`). |

### NPM Scripts

- `npm run dev` — Starts Next.js development server (`next dev`, default `http://localhost:3000`).
- `npm run build` — Builds production bundle (`next build`).
- `npm run start` — Serves production build (`next start`).
- `npm run lint` — Runs ESLint across the repository (ignoring `.next/**`, `out/**`, `build/**`, `_legacy/**`).

---

## 4. Application Architecture & Component Hierarchy

```mermaid
flowchart TD
    RootLayout["app/layout.js (RootLayout + SEO Metadata + CDN Scripts)"] --> StructuredData["components/StructuredData.js (JSON-LD)"]
    RootLayout --> Home["app/page.js ('use client' Main SPA)"]

    Home --> Preloader["components/Preloader.js + Preloader.css"]
    Home --> Navbar["Fixed Top Navbar (Bootstrap Collapse + Hamburger)"]
    Navbar --> BlogNavButton["components/BlogNavButton.js"]

    Home --> Hero["#home Hero Section (Particles.js + Typing Rotator + CTAs)"]
    Home --> About["#about About Section (Timeline + Work Process)"]
    About --> VP1["components/VariableProximity.js"]

    Home --> TechStack["components/TechStack.js (#skills)"]
    TechStack --> SkillsData["components/skillsData.js"]
    TechStack --> VP2["components/VariableProximity.js"]
    TechStack --> CoreCard["CoreCard (6 featured skills)"]
    TechStack --> BentoCard["BentoCard + SkillChip (4 categories)"]
    TechStack --> DevOpsMarquee["DevOpsMarquee (2-row loop + mobile grid)"]

    Home --> Projects["#projects Projects Section (6 Cards + Carousels)"]
    Projects --> VP3["components/VariableProximity.js"]

    Home --> Contact["#contact Contact Section (Form + Direct Channels)"]
    Contact --> VP4["components/VariableProximity.js"]
    Contact -->|"POST /api/contact (JSON)"| ContactAPI["app/api/contact/route.js"]
    ContactAPI -->|"SMTP (TLS/STARTTLS)"| Nodemailer["Nodemailer -> Owner Mail + Sender Auto-Reply"]
```

### Section-by-Section Runtime Breakdown (`app/page.js`)

1. **State & Refs (`app/page.js:17-36`):**
   - `activeSection` (`"home"`): Updated on scroll (`window.scrollY >= section.offsetTop - 150`) and nav clicks.
   - `scrolled` (`false`): True when `window.scrollY > 50` (switches navbar to frosted dark glass).
   - `showBackToTop` (`false`): True when `window.scrollY > 300`.
   - `isMenuOpen` (`false`): Synced to Bootstrap collapse events (`show.bs.collapse` / `hide.bs.collapse`) on `#navbarNav` to drive `Hamburger` state and `.menu-open` class.
   - Typing state (`typedText`, `displayIndex`, `isDeleting`): Cycles through `roles` at `80ms` type speed, `45ms` delete speed, `900ms` pause after completion, `400ms` pause before start.
   - Contact state: `form` (`{ name, email, topic: "general", message, company: "" }`) and `status` (`{ loading, error, success }`).
   - Section refs (`aboutRef`, `skillsRef`, `projectsRef`, `contactRef`): Created with `useMemo(() => ({ current: null }), [])` and passed as `containerRef` to `<VariableProximity />`.
2. **Preloader (`<Preloader />`):**
   - Renders fixed at `z-index: 999999`, locks `document.body.style.overflow = "hidden"`, cycles greetings every `280ms`, increments progress by `2–5%` every `24ms` (~`0.8s–1.2s` total), then slides up (`transform: translateY(-100%)` over `0.8s`) and unmounts (`isFinished`). Clicking anywhere or pressing `Escape` skips immediately.
3. **Navbar (`nav.custom-navbar.fixed-top`):**
   - Brand link `#home`, responsive `Hamburger` toggle, 5 section links (`Home`, `About`, `Skills`, `Projects`, `Contact`), and `<BlogNavButton href="https://medium.com/@amnlkk2001" />`.
4. **Hero (`#home`):**
   - Full-viewport (`min-vh-100`) black section with `#particles-js` canvas (80 white particles, repulse on hover, push on click).
   - Desktop left social sidebar (`d-none d-lg-flex`) + mobile inline social row (`d-lg-none`).
   - Animated text column (`animejs` timeline on mount): greeting, `<h1>` name, `<h2>` typing role rotator, lead pitch, `"Get In Touch"` (`#contact`) & `"Download CV"` (`/resume.pdf`) buttons.
   - Right column: `/images/profile3.png` with grayscale + bottom linear mask fade.
5. **About (`#about`):**
   - Left (`col-lg-4`): `/images/profile.png` with grayscale-to-color hover transition and layered drop shadows.
   - Right (`col-lg-8`): Bio card, 3-entry Academic Background vertical timeline, and 4-item Work Process grid.
6. **Skills (`#skills` via `<TechStack skillsRef={skillsRef} />`):**
   - Ambient gold/indigo blurred blobs + `requestAnimationFrame` section spotlight + per-card CSS `--mx`/`--my` spotlights.
   - Core Strip (6 featured cards with level badges).
   - Accessible `role="tablist"` (`All`, `Frontend`, `Backend`, `Database`, `ML & Data`) controlling Framer Motion Bento Grid (`role="tabpanel"`).
   - Skill chips with hover tooltips (`Used in: ...`).
   - Currently Learning dashed strip + 2-row CSS-animated DevOps marquee (switches to static grid under `@media (prefers-reduced-motion: reduce)`).
7. **Projects (`#projects`):**
   - 3-column desktop / 2-column tablet / 1-column mobile Bootstrap grid (`col-md-6 col-lg-4 project-col`), animated via `animejs` IntersectionObserver stagger on every viewport entry.
   - Cards with `images.length > 1` render Bootstrap 5 carousels (`#carousel-${idx}`).
8. **Contact (`#contact`):**
   - Left (`col-lg-6`): Form posting JSON to `/api/contact` with hidden `company` honeypot, topic `<select>`, auto-dismissing status banner (`5s`).
   - Right (`col-lg-6`): Direct contact channel list + `"Current Location: Colombo, Sri Lanka"`.
9. **Footer & Back-to-Top:**
   - Footer copyright (`© 2025 Ayesh Madhuranga. All Rights Reserved.`) and floating circular Back-to-Top button.

---

## 5. Data Inventory (Current Hardcoded Content)

### Hero Typing Roles (`app/page.js:21-24`)
- `"Software Engineer"` · `"Full Stack Developer"` · `"AI Enthusiast"` · `"DevOps Learner"`

### Academic Background & Work Process (`app/page.js:525-583`)
- **2022 – Present:** BSc (Hons) in Information Technology — *HORIZON Campus* (focus on Full Stack Development)
- **2018 – 2020:** G.C.E. Advanced Level (Technology Stream) — *Rajasinghe Central College , Hanwella*
- **2012 – 2017:** G.C.E. Ordinary Level — *Rajasinghe Central College , Hanwella*
- **Work Process:** `#01 Research` · `#02 Design` · `#03 Build` · `#04 Deploy`

### Tech Stack Dataset (`app/components/skillsData.js`) — 28 Active + 3 Learning

| Group | Count | Items |
| :--- | :---: | :--- |
| **Core Strip (`featured: true`)** | 6 | React (`Daily use`), Next.js (`Daily use`), Node.js (`Daily use`), Express (`Daily use`), Java (`Core skill`), MongoDB (`Daily use`) |
| **Frontend (`frontend`)** | 7 | React, Next.js, JavaScript, TypeScript, HTML, CSS, Tailwind CSS |
| **Backend (`backend`)** | 6 | Node.js, Express, Python, Django, FastAPI, Java |
| **Database (`database`)** | 2 | MongoDB, MySQL |
| **ML & Data (`ml`)** | 5 | TensorFlow, PyTorch, NumPy, Pandas, Scikit-learn |
| **Tools & DevOps (`devops` marquee)** | 8 | Docker, GitHub, GitHub Actions, VS Code, Postman, Android Studio, Jupyter, Google Cloud |
| **Currently Learning (`learningSkills`)** | 3 | Spring Boot, GraphQL, Kubernetes |

### Projects Portfolio (`app/page.js:607-614`) — 6 Projects

| # | Title | Images | Tech Icons | GitHub Link | Live Demo |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **AppStruct - AI-Powered Blueprint Generator** | `project1.png` | `FaReact`, `FaRobot`, `FaNodeJs` | `https://github.com/DevAyesh/AppStruct` | `https://app-struct.vercel.app/` |
| 2 | **Contact Management API** | `project2.png`, `project2_detail.png` (carousel) | `FaNodeJs`, `SiExpress`, `SiMongodb` | `https://github.com/DevAyesh/contact-backend` | `null` |
| 3 | **Personal Portfolio Website** | `project3.png` | `SiNextdotjs`, `FaReact`, `FaCode` | `https://github.com/DevAyesh/nextjs-portfolio` | `https://portfolio-six-sand-83.vercel.app` |
| 4 | **Vegetable Marketplace - Android App** | `project4.png`, `project4_detail1.png`, `project4_detail2.png` (carousel) | `FaJava`, `FaAndroid`, `SiFirebase` | `https://github.com/AkilaShashimantha/Mobile-App-Development` | `null` |
| 5 | **Credit Risk Prediction Model** | `project7.png`, `project7_detail.png` (carousel) | `FaPython`, `FaRobot`, `SiPandas` | `https://github.com/DevAyesh/nextjs-portfolio.git` *(wrong repo!)* | `null` |
| 6 | **SmartInventory – AWS Cloud Deployment** | `project6_aws_arch.png`, `project6_aws_dashboard.png`, `project6_aws_cloudwatch.png` (carousel) | `FaAws`, `FaServer`, `FaDatabase` | `#` *(placeholder!)* | `null` |

### Contact & Social Links (`app/page.js:429-435, 794-828`)
- **GitHub:** `https://github.com/DevAyesh` (`DevAyesh`)
- **LinkedIn:** `https://www.linkedin.com/in/ayesh-madhuranga-nawarathna-4b2a33217`
- **Medium / Blog:** `https://medium.com/@amnlkk2001`
- **Email:** `ayeshmaduranga2001@gmail.com`
- **Phone:** `+94 77 123 4567` *(placeholder number in Contact card)*
- **Location:** `Colombo, Sri Lanka`
- **Hero-only generic links:** `https://stackoverflow.com` and `https://instagram.com`

---

## 6. Backend API & Security Architecture (`POST /api/contact`)

**Endpoint:** `POST /api/contact` (`app/api/contact/route.js`)

### Request & Response Contract

- **Request Body (JSON):**
  ```json
  {
    "name": "string (2–100 chars, required)",
    "email": "string (valid email <= 254 chars, required)",
    "topic": "string (optional, defaults to 'General', CRLF stripped, max 100 chars)",
    "message": "string (5–3000 chars, required)",
    "company": "string (honeypot — must be empty for real users)"
  }
  ```
- **Responses:**
  - `200 OK` `{ "ok": true }` — Email sent (or honeypot `company` was populated and silently ignored).
  - `400 Bad Request` `{ "error": "..." }` — Missing fields, invalid lengths, or invalid email format (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).
  - `429 Too Many Requests` `{ "error": "Too many requests. Please wait a few minutes before trying again." }` — Exceeded 5 requests within a 10-minute window for that IP.
  - `500 Internal Server Error` `{ "error": "Contact service is temporarily unavailable..." | "Failed to send message..." }` — Missing SMTP env vars or primary `sendMail` failure.

### Security & Delivery Mechanics

1. **IP Rate Limiting:** Reads `x-forwarded-for` (first IP). Stores `{ count, resetAt }` in an in-memory `Map` (`RATE_LIMIT_WINDOW = 10 * 60 * 1000`, `MAX_REQUESTS_PER_WINDOW = 5`). Skips limiting when IP resolves to `"unknown"` (e.g., local dev without proxy headers).
2. **Honeypot:** Hidden input `name="company"` (`display: none`, `left: -9999px`, `tabIndex={-1}`); if truthy on the server, returns `200 { ok: true }` without sending email.
3. **Header & XSS Sanitization:** Strips `\r` and `\n` from `topic` before placing it in email subjects. Escapes `& < > " '` via `escapeHtml()` before interpolating `name` and `topic` into the HTML auto-reply body.
4. **SMTP Transport (`nodemailer`):**
   - `secure: Number(process.env.SMTP_PORT) === 465` (uses implicit TLS on `465`, STARTTLS on `587`).
   - Timeouts: `connectionTimeout: 10000`, `greetingTimeout: 10000`, `socketTimeout: 10000`.
5. **Isolated Auto-Reply:** Primary notification to `CONTACT_TO` is awaited and critical; the HTML/text auto-reply to the sender is wrapped in its own `try/catch` so auto-reply failure logs a warning but still returns `200 { ok: true }`.

### Environment Variables (Keys Only — Never Commit Secrets)

| Variable | Required | Used In | Purpose |
| :--- | :---: | :--- | :--- |
| `SMTP_HOST` | Yes | `app/api/contact/route.js` | SMTP server hostname (e.g., `smtp.gmail.com`). |
| `SMTP_PORT` | Yes | `app/api/contact/route.js` | SMTP port (`587` STARTTLS or `465` SSL/TLS). |
| `SMTP_USER` | Yes | `app/api/contact/route.js` | SMTP auth username & `"From"` email address. |
| `SMTP_PASS` | Yes | `app/api/contact/route.js` | SMTP password / Gmail 16-char App Password. |
| `CONTACT_TO` | Yes | `app/api/contact/route.js` | Destination inbox for contact notifications. |
| `NEXT_PUBLIC_SITE_URL` | Optional | `layout.js`, `StructuredData.js`, `robots.js`, `sitemap.js` | Canonical domain override (defaults to `https://portfolio-six-sand-83.vercel.app`). |

> **Note on `.env.local`:** Local `.env.local` also contains an unused `Encryption` key and a commented-out `#RESEND_API_KEY` key from earlier experimentation. Neither is read by the codebase.

### HTTP Security Headers (`next.config.mjs`)

Applied to `source: "/(.*)"`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

---

## 7. Styling, Design System & Animation Systems

### Color Palette

| Token / Hex | Role |
| :--- | :--- |
| `#05050a` | Primary dark background (`html, body`, `.bg-dark-section`, `.contact-section`, `.preloader-root`) |
| `#0a0a14` | Secondary section background (`.bg-secondary-section`: About, Projects, Footer) |
| `#030303` | TechStack section background (`.ts-section`) |
| `#000000` | Hero section & project card base background |
| `#FFB343` | Primary brand accent (amber/gold — CTAs, active nav, `--bs-warning`, `--bs-primary`, spotlights, highlights) |
| `#e6a139` | Hover/darker amber state |
| `#3B82F6` | Academic timeline dot & period label accent |
| `#27c93f` | Preloader `"Available for work"` status indicator |
| `#34d399` / `#dc2626` | Contact form success / error text colors |

### Typography

- `globals.css` (L17 & L2503) declares `font-family: "Poppins", sans-serif;` — **however, `Poppins` is not loaded in `layout.js`**, so the body falls back to the OS sans-serif stack (`Segoe UI` / `Arial` / system-ui).
- `layout.js:85` loads Google Fonts `Inter` and `JetBrains Mono` (used by `Preloader.css`).
- `VariableProximity.css:1` loads `Roboto Flex` (`opsz` 8..144, `wght` 100..1000) for all 4 section headings.

### `app/globals.css` Section Map (3,257 Lines)

| Line Range | Contents | Status |
| :---: | :--- | :--- |
| `1–89` | Bootstrap CSS variables, resets, `.section-padding`, `.btn-warning` / `.btn-outline-warning` overrides | Active |
| `90–324` | `.custom-navbar`, `.blog-nav-btn`, mobile full-screen drawer (`<= 991px`, `<= 575px`) | Active (partially overridden at L2081/L2306) |
| `325–447` | `.hero-section`, `#particles-js`, `.hero-role` & `.role-caret`, `.social-links` | Active |
| `448–656` | `#about` profile card, `.about-content-card`, `.work-process-grid`, `.education-timeline` | Active |
| `657–862` | Legacy About/Skills/TechStack pill & card classes (`.tech-stack-list`, `.stack-bg-icons`, `.stack-pill`) | **Dead Legacy CSS** |
| `863–1535` | **TechStack 2026 (`ts-` & `ts2-` design system):** spotlight, liquid blobs, Core Strip, Filter Tabs, Bento Grid, Skill Chips & Tooltips, Learning Row, Dual Marquee, responsive rules, `prefers-reduced-motion` | **Active** |
| `1537–1732` | `.roaming-icons` / `.roam-path-*` keyframes | **Dead Legacy CSS** |
| `1737–1857` | `.custom-card` (unused) and `.project-card` / `.project-preview-img` / `.project-links` | Active |
| `1859–2000` | `.contact-glass-card`, `.contact-info-item`, `.contact-location` (plus unused `.contact-input`/`.contact-submit-btn`) | Partially Active |
| `2001–2131` | `.back-to-top`, `.hero-img`, mobile media queries | Active (partially duplicated at L2243–2327) |
| `2134–2413` | `.hover-effect`, `.constellation-container` (Tech Constellation), `.tech-cards-column`, duplicate `.back-to-top` & `.hero-img` | **Mostly Dead Legacy + Duplicate Overrides** |
| `2415–2644` | Active `.contact-section`, `.contact-form-card`, `.contact-new-input`, `.contact-simple-message` (plus unused `.contact-new-info-item`/`.contact-social-link`) | Partially Active |
| `2646–3178` | Old `TechOrbit` (`tech-orbit-container`) & `TechTree` (`tech-tree-container`) component styles | **Dead Legacy CSS** |
| `3180–3257` | `.reveal` scroll animation classes (`from-bottom`, `from-left`, `from-right`, `zoom`, `fade-only`, `.visible`, delays, `prefers-reduced-motion`) | Active |

### Responsive Breakpoints & Accessibility

- **Breakpoints:** `min-width: 1024px` (centered Core Strip), `max-width: 991px` (Bootstrap `lg` mobile drawer & navbar), `max-width: 768px` (1-col Bento Grid), `max-width: 767px` (section padding & mobile adjustments), `max-width: 640px` (compact Core cards & tabs), `max-width: 576px` / `575px` (small mobile sizing).
- **Reduced Motion:** Both `TechStack.js` (`useSyncExternalStore` watching `(prefers-reduced-motion: reduce)`) and `globals.css` (`@media (prefers-reduced-motion: reduce)`) disable transitions, stagger delays, spotlights, and swap the animated DevOps marquee for a static `.ts2-devops-grid`.

### Animation Systems Summary

1. **Preloader Curtain (`Preloader.js` + CSS):** `setInterval` progress + CSS `transform: translateY(-100%)`.
2. **Hero Entrance (`animejs` `createTimeline`):** Sequenced mount entrance for hero text, buttons, and social icons.
3. **Scroll Reveals (`IntersectionObserver` + CSS `.reveal`):** Toggles `.visible` on scroll in/out (re-animates on every scroll).
4. **Project Cards (`IntersectionObserver` + `animejs` `animate`/`stagger`):** Re-animates `.project-col` cards (`120ms` stagger) on each entry into `#projects`.
5. **TechStack (`animejs` + `framer-motion` + CSS keyframes):** One-shot Anime.js entrance (`ts2-reveal`), Framer Motion `popLayout` tab filtering, CSS infinite horizontal marquees, `requestAnimationFrame` spotlights.
6. **Variable Headings (`VariableProximity.js`):** Continuous `requestAnimationFrame` loop recalculating per-letter distance to cursor and mutating `fontVariationSettings`.

---

## 8. Static Assets (`public/`) Inventory & Usage Matrix

| Path | Referenced In | Status |
| :--- | :--- | :--- |
| `public/images/og-image.png` | `app/layout.js:44, 58`, `app/components/StructuredData.js:73` | **Active** (124,903 B) |
| `public/images/profile.png` | `app/page.js:503` (About), `StructuredData.js:11` | **Active** (345,077 B) |
| `public/images/profile3.png` | `app/page.js:473` (Hero) | **Active** (618,457 B) |
| `public/images/project1.png` | `app/page.js:608` (AppStruct) | **Active** (219,238 B) |
| `public/images/project2.png`, `project2_detail.png` | `app/page.js:609` (Contact API carousel) | **Active** (799 KB / 849 KB) |
| `public/images/project3.png` | `app/page.js:610` (Portfolio) | **Active** (124,903 B) |
| `public/images/project4.png`, `project4_detail1.png`, `project4_detail2.png` | `app/page.js:611` (Veg Marketplace carousel) | **Active** (326 KB / 722 KB / 236 KB) |
| `public/images/project7.png`, `project7_detail.png` | `app/page.js:612` (Credit Risk ML carousel) | **Active** (88 KB / 118 KB) |
| `public/images/project6_aws_arch.png`, `project6_aws_dashboard.png`, `project6_aws_cloudwatch.png` | `app/page.js:613` (SmartInventory AWS carousel) | **Active** (584 KB / 259 KB / 196 KB) |
| `public/google2eb5ad3c5bcd2b20.html` | Google Search Console verification | **Active** (55 B) |
| `public/images/profile1.png` | — | **Unused** (993,701 B) |
| `public/images/profile2.png` | — | **Unused** (439,909 B) |
| `public/images/project5.png` | — | **Unused** (437,361 B) |
| `public/images/project6.png` | — | **Unused** (562,967 B) |
| `public/globe.svg`, `public/next.svg` | — | **Unused** (Next.js starter SVGs) |
| `/resume.pdf` *(expected at `public/resume.pdf`)* | `app/page.js:454` (`"Download CV"` button) | **MISSING — 404!** |

---

## 9. CI/CD, SEO & Deployment Configuration

### GitHub Actions (`.github/workflows/ci.yml`)
- **Triggers:** `push` and `pull_request` targeting `main` and `dev`.
- **Concurrency:** Cancels in-progress runs on non-`main` branches.
- **Jobs:**
  1. `lint-and-build` (`ubuntu-latest`, Node `22`, `10m` timeout): Caches `.next/cache`, runs `npm ci`, `npm run lint`, and `npm run build` (`NEXT_TELEMETRY_DISABLED=1`).
  2. `dependency-review` (`pull_request` only, `5m` timeout): Runs `actions/dependency-review-action@v5` with `fail-on-severity: high`.
  3. `secret-scan` (`ubuntu-latest`, `5m` timeout): Full-history checkout (`fetch-depth: 0`) scanned with `gitleaks/gitleaks-action@v3`.

### Dependabot (`.github/dependabot.yml`)
- Weekly schedule for `npm` (max 3 open PRs, grouped into `react-and-next` and `minor-and-patch`) and `github-actions` (max 2 open PRs).

### SEO & Discovery
- **OpenGraph / Twitter / Verification:** Configured via Next.js `metadata` export in `app/layout.js:7-77` (includes Google Search Console meta tag + `public/google2eb5ad3c5bcd2b20.html`).
- **JSON-LD:** `StructuredData.js` embeds `Person`, `WebSite`, and `ProfilePage` schema linked by `@id`.
- **Crawl Directives:** `app/robots.js` blocks `/api/` and advertises `/sitemap.xml` (`app/sitemap.js`).

---

## 10. Known Issues, Technical Debt & Pitfalls for Future Changes

### High Severity (Broken Links & Missing Assets)
1. **Missing CV File (`app/page.js:454`):** `"Download CV"` links to `/resume.pdf`, which does not exist in `public/`. Clicking it yields a 404.
2. **Wrong GitHub URL on Project 5 (`app/page.js:612`):** `"Credit Risk Prediction Model"` links to `https://github.com/DevAyesh/nextjs-portfolio.git` instead of its actual repository.
3. **Placeholder GitHub URL on Project 6 (`app/page.js:613`):** `"SmartInventory – AWS Cloud Deployment"` has `github: "#"` with `target="_blank"`.
4. **Placeholder Contact/Social Values (`app/page.js:433-434, 464-465, 798`):** Hero Stack Overflow & Instagram icons link to generic homepages (`https://stackoverflow.com`, `https://instagram.com`); Contact card phone is `+94 77 123 4567`.

### Medium Severity (Runtime, Styling, Performance & Dependencies)
5. **Unloaded `Poppins` Font (`app/globals.css:17, 2503`):** `Poppins` is declared as the primary body font but is never imported in `app/layout.js` (which only loads `Inter` and `JetBrains Mono`).
6. **`particles.js` Script Race Condition (`app/layout.js:91` vs `app/page.js:131`):** `particles.min.js` loads with `strategy="afterInteractive"`. If `Home`'s mount `useEffect` executes before the external script finishes loading, `window.particlesJS` is `undefined` and particles silently fail to initialize.
7. **Duplicate & Conflicting CSS Rules in `app/globals.css`:**
   - `.back-to-top` is defined twice (`L2014–2056` and `L2244–2281`); the second block wins (`display: block` instead of `flex`, `color: #FFB343` instead of `#ffffff`, `45px` instead of `40px`).
   - `.hero-img` is defined three times (`L392`, `L2058`, `L2283`).
   - `.custom-navbar` mobile transparency (`L178` & `L301`) is overridden later by `background: #05050a !important;` at `L2082` and `L2307`.
   - `.back-to-top.show` references `animation: fadeInUp 0.3s ease;` (`L2039`, `L2273`), but `@keyframes fadeInUp` is never defined in `globals.css`.
   - `.tech-card:hover` (`L2348–2353`) sets flexbox properties (`justify-content`, `align-items`) without `display: flex`.
8. **Unused NPM Packages (`package.json`):** `motion` (`^12.23.26`) duplicates `framer-motion`, and `ogl` (`^1.0.11`) is completely unused.
9. **Unoptimized `<img>` Assets:** All 12+ active images use raw `<img>` instead of `next/image` (triggering 4 ESLint warnings), serving large raw PNGs (up to ~849 KB).
10. **In-Memory Rate Limiter Limitation (`app/api/contact/route.js:5`):** `rateLimitMap` resets on server restarts and is not shared across serverless Lambda instances on Vercel.
11. **Preloader Accessibility & UX (`app/components/Preloader.js`):** Renders a second `<h1>` (`aria-hidden="true"`), runs on every single page load (no `sessionStorage` check), and `handleFinish` is not guarded with a `hasExited` ref against rapid double-click/`Escape` calls. Also, `body.style.overflow = "hidden"` can conflict if unmounted early.

### Low Severity (Dead Code, Minor Data Mismatches & Docs Drift)
12. **Dead Code in `app/page.js`:**
    - Unused imports: `Image` (`next/image`), `Script` (`next/script`), plus 14+ completely unused `react-icons` imports (`FaPhp`, `FaLaravel`, `FaVuejs`, `FaGitAlt`, `FaFigma`, `FaLinux`, `FaGlobe`, `IoLogoIonic`, `SiFlask`, `SiFramer`, `SiMui`, `SiPostgresql`, `SiOpencv`, `SiSpringboot`, etc.).
    - Dead arrays `techStack` (`L235–290`) and `bgIcons` (`L292–313`) left over before `<TechStack />` extraction.
    - Section refs (`L32–35`) use `useMemo(() => ({ current: null }), [])` instead of `useRef(null)`.
13. **Minor Dead Code in Skills Components:**
    - `app/components/skillsData.js:19-20` imports `FaCode`, `FaServer`, `FaDatabase`, `FaRobot`, `FaTools` unused in that file (they are imported again in `TechStack.js`).
    - `DevOpsMarquee({ reducedMotion })` (`TechStack.js:172`) accepts `reducedMotion` without using it (CSS media query handles it).
    - `BENTO_SIZE` values (`wide`, `tall`, `normal`) in `skillsData.js:320-325` all map to `grid-column: span 1` in `globals.css:1185-1187`.
    - `skillsData.js:294` lists `"Google Cloud"` with `usedIn: ["SmartInventory AWS"]` (AWS vs GCP mismatch).
14. **~1,200+ Lines of Dead Legacy CSS (`app/globals.css`):** Styles for removed `TechOrbit`, `TechTree`, `Constellation`, `Roaming Icons`, and legacy Contact/About cards remain in the bundle.
15. **Outdated Metadata & Docs:**
    - `README.md` still documents deleted files (`TechOrbit.js`, `TechTree.js`, `globals-fixed.css`, `page.module.css`).
    - `package.json` still has `"name": "temp_app"`.
    - Footer copyright year is hardcoded to `2025` (`app/page.js:837`).
    - Empty `_legacy/` directory and unused PNG/SVG files in `public/`.

---

## 11. Agent Quick-Start Guide for Future Changes

### Where to Edit What

| Change Goal | Target File(s) & Exact Location | Notes |
| :--- | :--- | :--- |
| **Add / Edit / Feature a Skill** | `app/components/skillsData.js` | Add object to `skills` (or `learningSkills`). Set `featured: true` to display in Core Strip. No JSX edits needed. |
| **Add / Edit a Project Card** | `app/page.js:607-614` + `public/images/` | Add object to the inline array. If using a new icon name, also import it and register it in `IconMap` at `app/page.js:658`. |
| **Update Hero Roles / Bio / Education / Contact Info** | `app/page.js` (`L21-24`, `L441-585`, `L794-828`) | Also update `app/components/StructuredData.js` and `app/layout.js` if job title, bio, or social URLs change. |
| **Modify Contact Form Fields or Email Template** | `app/page.js:28, 701-784` + `app/api/contact/route.js` | Keep `company` honeypot and `escapeHtml()` sanitization intact. |
| **Customize Preloader Greetings / Timing** | `app/components/Preloader.js` + `Preloader.css` | Edit `GREETINGS` array (`L6-12`) or intervals (`L49, L54`). |
| **Update SEO / Meta / Domain** | `app/layout.js`, `StructuredData.js`, `robots.js`, `sitemap.js` | Set `NEXT_PUBLIC_SITE_URL` in production env to override fallback Vercel URL. |
| **Modify Styles** | `app/globals.css` (or `Preloader.css`) | **Caution:** Check the bottom of `globals.css` for duplicate rules (e.g., `.back-to-top`, `.hero-img`, `.custom-navbar` media queries) before adding overrides. |

### Verification Commands Before Finishing Any Edit

```powershell
npm run lint
npm run build
```

Both commands mirror `.github/workflows/ci.yml` (`lint-and-build` job). Ensure `npm run lint` introduces zero new warnings/errors and `npm run build` succeeds before committing to `dev` or `main`.
