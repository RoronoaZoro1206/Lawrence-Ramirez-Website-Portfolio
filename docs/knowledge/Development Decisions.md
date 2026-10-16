# Development Decisions

Architectural, design, and technical decisions log for the Website Portfolio project.

## 2026-10-15: Architecture & Framework Selection
- **Decision:** Build as a single-page static application using React 19, TypeScript, and Vite.
- **Rationale:** Keeps configuration minimal, provides fast Hot Module Replacement during development, produces optimized static assets (`dist/`) suitable for any CDN or GitHub Pages deployment without requiring server-side runtime infrastructure.

## 2026-10-15: Styling Strategy — Authored Vanilla CSS
- **Decision:** Use pure vanilla CSS (`src/styles/tokens.css` and `src/styles/global.css`) instead of Tailwind CSS, CSS-in-JS, or large UI libraries (Material UI, Ant Design).
- **Rationale:** Grants complete design control over the warm editorial aesthetic, prevents library bundle bloat, ensures lightning-fast build times, and makes responsive design token adjustments effortless.

## 2026-10-15: Typography & Third-Party Dependencies
- **Decision:** Rely on local system fonts rather than Google Fonts or Typekit.
- **Rationale:** Eliminates external DNS lookups, avoids render-blocking font downloads, respects user privacy by avoiding third-party CDN tracking, and ensures reliable offline performance.

## 2026-10-15: Security & Destination Validation
- **Decision:** Implement strict protocol sanitization (`src/lib/links.ts`) and test it via the native Node.js test runner.
- **Rationale:** Untrusted links in personal portfolios risk Open Redirects, XSS via `javascript:` URI schemes, or email header injection. Links only activate if they begin with `https://`, and email links require valid recipient formats without newline injection.

## 2026-10-17: Tri-Tool AI Knowledge Management Integration
- **Decision:** Configure project-isolated instances of Graphify, Obsidian, and ICM for `Website Portfolio`, mirroring the BananaVision AI engineering standard.
- **Rationale:**
  - **Graphify (`graphify-out/`):** Codebase graph modeling TypeScript components, data schemas, and module relationships for immediate query-based context retrieval.
  - **Obsidian (`docs/knowledge/`):** Human-readable, version-controlled markdown notes with bidirectional links (`[[...]]`) for architecture and design specs.
  - **ICM (`.icm/memories.db`):** Local SQLite memory storage retaining durable decisions across coding sessions without mixing with other repositories.

## 2026-10-17: Server Port Alignment (Port 3000) & Startup Automation
- **Decision:** Align Vite development and preview configurations to port 3000 (`host: '0.0.0.0', port: 3000`), provide `dev.bat` / `dev.sh` and `start.bat` / `start.sh` startup scripts, and configure `"start": "vite --open"`.
- **Rationale:** Running standard static file servers (`npx serve`) directly against uncompiled project roots fails to transpile `.tsx` files, resulting in blank browser screens. Dedicated scripts automate process cleanup on port 3000 and ensure either Vite development compilation or static production bundle serving (`dist/`) occurs reliably.

## 2026-10-17: Developer Profile & Project Showcase
- **Decision:** Populate `src/data/portfolio.ts` with Lawrence Ramirez's verified full-stack and AI projects: BananaVision (edge computer vision & YOLOv8), Cebu City Government Portal Replica (accessible civic web app), and Light Editorial Portfolio.
- **Rationale:** Replaces initial generic placeholders with real engineering achievements, validated GitHub repository links, and comprehensive technical skill groupings.
