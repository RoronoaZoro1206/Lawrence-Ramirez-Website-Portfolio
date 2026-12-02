# Architecture

System architecture, stack choices, build pipeline, and security boundaries for the portfolio application.

## 1. Technology Stack
- **Framework:** React 19 (`react`, `react-dom`)
- **Language:** TypeScript 5.9 (`typescript`, `@types/react`, `@types/react-dom`, `@types/node`)
- **Build Tool & Bundler:** Vite 8 (`vite`, `@vitejs/plugin-react`)
- **Styling:** Authored Vanilla CSS with custom properties (`src/styles/tokens.css`, `src/styles/global.css`)
- **Motion & Icons:** Motion (`motion/react`) for GPU-composited reveals + Lucide React (`lucide-react`) vector icons
- **External Data:** Public GitHub REST API (`src/lib/github.ts`) with in-memory + `sessionStorage` caching and `safeWebUrl` validation
- **Testing:** Node.js native test runner (`node:test`, `node:assert/strict`), Playwright (`@playwright/test`), and Axe Accessibility Engine (`@axe-core/playwright`).

## 2. Directory Structure
```text
src/
  components/       Presentation components (Header, Hero, Work, ProjectCard, Experience, About, Education, Contact, Footer, BackToTop, ScrollProgress, ErrorBoundary)
  data/             Typed content records (portfolio.ts)
  lib/              links.ts (destination sanitizer), router.ts (tab routing and titles), contact.ts (form validation),
                    theme.ts, pillars.ts, motion.ts (reduced-motion hook), social-meta.ts (build-time sharing URLs)
  styles/           Design tokens (tokens.css) and global stylesheets (global.css)
  App.tsx           Tab-page composition, skip link, error boundary, document title
  main.tsx          React root entry point and stylesheet imports
docs/
  design/           Static preview diagrams (portfolio-layout.svg)
  knowledge/        Obsidian documentation vault and internal links
  superpowers/      Design specifications and implementation plans
scripts/
  verify-ui.mjs     Automated Playwright browser & accessibility verification suite
tests/
  links.test.ts     URL and email destination security tests
  portfolio.test.ts Project and toolkit data contracts
  sections-and-contact.test.ts  Section data, contact form, router, screenshot and social-meta tests
public/
  images/           Project screenshots: PNG originals plus full-resolution WebP copies served via <picture>
  robots.txt        Allows indexing of the whole site
```

## 3. Data Flow & Content Decoupling
All user-facing text, projects, and personal data reside in [[Components and Layout|src/data/portfolio.ts]]. Components receive typed props and render escaped text.
- `Project`: Strongly-typed record for projects (`id`, `title`, `description`, `category`, `technologies`, `artwork`, `placeholder`, `url`, `sourceUrl`).
- `profile`: Strongly-typed record for developer background, focus, introduction, email, and social links.
- `skillGroups`: Categorized technology lists (Languages, Frameworks, Tools).

## 4. Security Boundaries
- **No Client Secrets:** All frontend code and assets are public. No environment variables containing secrets are permitted.
- **Protocol Validation (`src/lib/links.ts`):** Only absolute `https://` URLs are permitted. Relative paths, `javascript:`, `data:`, `file:`, and credentials (`user:pass@host`) produce `undefined` and disable clickable links.
- **Email Injection Protection:** Email links (`mailto:`) validate email syntax and strictly reject carriage returns (`\r`) or line feeds (`\n`) to prevent mail header injection.
- **Reverse Tabnabbing:** All external links (`target="_blank"`) enforce `rel="noopener noreferrer"`.
- **Search Engine Indexing:** The site is indexable: `index.html` has no `noindex` directive and `public/robots.txt` allows all paths.
- **Build-Time Social Meta (`src/lib/social-meta.ts`, `vite.config.ts`):** On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` (a bare hostname) is validated as a plain public hostname and used to make `og:image` / `twitter:image` absolute and to add `og:url` plus a canonical link. Local builds without that variable leave `index.html` unchanged.
