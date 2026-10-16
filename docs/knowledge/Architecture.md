# Architecture

System architecture, stack choices, build pipeline, and security boundaries for the portfolio application.

## 1. Technology Stack
- **Framework:** React 19 (`react`, `react-dom`)
- **Language:** TypeScript 5.9 (`typescript`, `@types/react`, `@types/react-dom`, `@types/node`)
- **Build Tool & Bundler:** Vite 8 (`vite`, `@vitejs/plugin-react`)
- **Styling:** Authored Vanilla CSS with custom properties (`src/styles/tokens.css`, `src/styles/global.css`)
- **Testing:** Node.js native test runner (`node:test`, `node:assert/strict`), Playwright (`@playwright/test`), and Axe Accessibility Engine (`@axe-core/playwright`).

## 2. Directory Structure
```text
src/
  components/       Presentation components (Header, Hero, Work, ProjectCard, About, Contact, Footer)
  data/             Typed content records (portfolio.ts)
  lib/              Validation and utility functions (links.ts)
  styles/           Design tokens (tokens.css) and global stylesheets (global.css)
  App.tsx           Single-page composition and skip link
  main.tsx          React root entry point and stylesheet imports
docs/
  design/           Static preview diagrams (portfolio-layout.svg)
  knowledge/        Obsidian documentation vault and internal links
  superpowers/      Design specifications and implementation plans
scripts/
  verify-ui.mjs     Automated Playwright browser & accessibility verification suite
tests/
  links.test.ts     URL and email destination security tests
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
- **Search Engine Indexing:** `index.html` includes `<meta name="robots" content="noindex, nofollow" />` while in placeholder development status.
