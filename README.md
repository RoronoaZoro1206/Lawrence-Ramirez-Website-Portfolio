# Lawrence Ramirez — Software Engineering Portfolio

> **Live Deployed Website:** [https://lawrence-ramirez-website-portfolio.vercel.app/](https://lawrence-ramirez-website-portfolio.vercel.app/)

A responsive, editorial software engineering portfolio built with **React 19, TypeScript, and Vite** for **Lawrence Ramirez** (BSIT undergraduate at Cebu Technological University – Main Campus). Designed around dual light/dark CSS design tokens, isolated six-tab navigation, curated full-stack and AI case studies, live GitHub REST API integration, WCAG 2.1 AA accessibility, and strict client-side security boundaries.

---

## Live Deployed Website

- **Production URL:** [https://lawrence-ramirez-website-portfolio.vercel.app/](https://lawrence-ramirez-website-portfolio.vercel.app/)
- **GitHub Profile:** [https://github.com/RoronoaZoro1206](https://github.com/RoronoaZoro1206)

---

## Screenshots

### Light Editorial Theme
![Lawrence Ramirez Portfolio — Light Mode](docs/screenshots/portfolio-home-light.png)

### Architectural Dark Theme
![Lawrence Ramirez Portfolio — Dark Mode](docs/screenshots/portfolio-home-dark.png)

---

## Technologies Used

- **Core Frontend:** React 19 (`react`, `react-dom`), TypeScript 5.9, Vite 8, Semantic HTML5
- **Styling & Design System:** Authored Vanilla CSS3 with Custom Properties (`src/styles/tokens.css`, `src/styles/global.css`) and a zero-CDN local system font stack
- **Animations & Micro-Interactions:** Motion (`motion/react`), `requestAnimationFrame` GPU-composited cursor follower & reading progress bar, CSS exponential ease-out transitions
- **Icons:** Lucide React (`lucide-react`) vector icon system via `src/components/Icon.tsx`
- **APIs & Integrations:** GitHub REST API (`https://api.github.com/users/RoronoaZoro1206/repos`) with in-memory + `localStorage` caching, plus configurable HTTPS JSON / `mailto:` contact dispatch
- **Hosting, Security & Telemetry:** Vercel (`vercel.json` SPA rewrites, Content-Security-Policy, and OWASP response headers), Vercel Analytics, Vercel Speed Insights
- **Testing & Quality Assurance:** Node.js Native Test Runner (`node:test`), Playwright (`@playwright/test`), Axe-Core (`@axe-core/playwright`), Prettier, Gitleaks CI secret scanning

---

## Key Features

- **Home & Engineer Profile:** Introduces Lawrence Ramirez with a responsive high-resolution WebP/PNG studio portrait, short engineering bio, availability metadata, and staggered GPU-composited intro animations.
- **Selected Work + Live GitHub Auto-Sync (`Portfolio` Tab):**
  - **8 Curated Case Studies** spanning computer vision, biometric hardware integration, civic web portals, healthcare booking, and Web Crypto applications—complete with full-resolution WebP + PNG `<picture>` previews, domain/pillar/keyword filtering, and safe repository links.
  - **Enriched GitHub Auto-Sync** fetches public repositories from the GitHub REST API (`/repos`, `/languages`, `/contents`, and `/readme` when present) with deduplication, 45-minute caching, Repository Spec Preview panels, and graceful offline/rate-limit fallback.
- **Smooth Isolated Tab Navigation:** Instant client-side routing across `Home`, `Portfolio`, `Experience`, `Skills`, `Education`, and `Contacts` synchronized with the browser History API (`#hash`, `?tab=`, pathname), per-tab document `<title>`, and keyboard skip-to-content support.
- **Persistent Light & Dark Mode:** Accessible header theme toggle synced with system `prefers-color-scheme`, persisted in `localStorage`, and paired with a theme-adaptive fine-pointer cursor ring.
- **Accessible Motion Hygiene:** All Hero reveals, tab transitions, scroll fade-ins, and pointer followers strictly honor `prefers-reduced-motion: reduce` and preserve WCAG 2.1 AA contrast (`>= 4.5:1`).
- **Validated Contact Form (`Contacts` Tab):** Client-side length, format, and CRLF header-injection validation (`src/lib/contact.ts`) that displays a clear `role="status"` confirmation banner upon submission alongside one-click email copying.
- **Defense-in-Depth Link Sanitization:** Every external destination passes through `safeWebUrl()` (`src/lib/links.ts`), accepting only absolute `https://` URLs without embedded credentials and enforcing `rel="noopener noreferrer"`.

---

## Setup Instructions

### Prerequisites
- **Node.js `>= 22.12.0`** and **npm**

### 1. Install Dependencies
```bash
git clone https://github.com/RoronoaZoro1206/Lawrence-Ramirez-Website-Portfolio.git
cd Lawrence-Ramirez-Website-Portfolio
npm ci
```

### 2. Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser (or use `dev.bat` on Windows / `./dev.sh` on macOS & Linux).

### 3. Build & Preview Production Bundle
```bash
npm run build
npm run preview
```
Outputs optimized static assets to `dist/` and serves the local production preview on `http://localhost:3000` (`start.bat` / `./start.sh`).

### 4. Run Verification Suite
```bash
npm test              # Unit tests: URL/mailto sanitization, GitHub API client, contact form, router & data contracts
npm run typecheck     # Strict TypeScript compiler verification
npm run format:check  # Prettier code style verification
npm run test:ui       # Playwright + Axe-Core E2E & WCAG 2.1 AA audit (against running server on port 3000 or PORTFOLIO_TEST_URL)
```

---

## Project Structure

```text
src/
  components/         Header, Hero, Work, ProjectCard, Experience, About, Education,
                      Contact, Footer, CursorFollower, Reveal, ScrollProgress,
                      SectionHeading, BackToTop, ErrorBoundary, Icon
  data/portfolio.ts   Typed profile, 8 featured projects, toolkit, education & credentials
  lib/
    github.ts         GitHub REST API client, enrichment, sanitizer & 45-min cache
    links.ts          Strict HTTPS URL and mailto sanitizer
    contact.ts        Contact form validation, CRLF stripping & submission transport
    router.ts         Isolated 6-tab router, history state & document titles
    motion.ts         Reduced-motion, fine-pointer & cursor utilities
    pillars.ts        4-pillar technology tag classifier
    skills.ts         Grouped toolkit pill matching & Portfolio filter helpers
    social-meta.ts    Build-time Open Graph / canonical URL resolver
    theme.ts          Persistent light/dark theme hook
  styles/             CSS custom-property tokens (tokens.css) & layout rules (global.css)
scripts/
  verify-ui.mjs       Automated Playwright + Axe-Core responsive & accessibility suite
tests/                Node native unit tests (links, portfolio, github, sections & contact)
vercel.json           Vercel build config, SPA rewrite, CSP & security headers
```

---

## Security & Accessibility Notes

- **Zero Client Secrets:** No private keys or credentials are stored in client source or `VITE_` variables.
- **Content Security Policy:** Configured in `vercel.json`, restricting `connect-src` to `'self'`, `https://api.github.com`, and Vercel telemetry endpoints while blocking framing (`frame-ancestors 'none'`).
- **Accessibility:** Semantic landmarks (`header`, `nav`, `main`, `footer`), logical `h1` → `h2` → `h3` hierarchy, focus-trapped certificate modal, `200%` CSS zoom reflow, and zero automated Axe WCAG 2.1 AA violations across desktop and mobile viewports.
