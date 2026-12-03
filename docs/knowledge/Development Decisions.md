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

## 2026-10-17: Comprehensive 5-Repository Portfolio Showcase

- **Decision:** Expand `src/data/portfolio.ts` to include all 5 software repositories authored by Lawrence Ramirez: BananaVision, Cebu City Government Replica Website, Biometric Fingerprint Scanner Attendance, SupremeShare (SSG Equipment Borrowing Tracker), and NCIP Region VII Indigenous Peoples Tracker.
- **Rationale:** Presents the full breadth of the developer's technical capabilities spanning computer vision, biometrics hardware SDKs, civic tech accessibility, student governance inventory workflows, and modern web systems.

## 2026-10-17: Portrait Showcase & Dual Light/Dark Mode System

- **Decision:** Integrate Lawrence Ramirez's official portrait headshot into `Hero.tsx` (with an ambient animated gradient halo, pulsating status pill, tech pill, and stat badge) and `About.tsx` (signature avatar). Implement a full dual-mode theme system (`src/lib/theme.ts`) with a header theme toggle button, system preference detection (`prefers-color-scheme`), `localStorage` persistence, and synchronized CSS custom properties across light and dark modes.
- **Rationale:** Elevates personal branding, creates an engaging first impression, and satisfies the user requirement for a modern, professional developer portfolio accessible in both high-contrast light and dark themes.

## 2026-10-17: Professional Icon Library (Lucide React) & Motion Animations

- **Decision:** Integrate `lucide-react` for system and domain icons and `motion/react` for GPU-accelerated spring animations, hover micro-interactions, and declarative `whileInView` scroll reveals.
- **Rationale:**
  - **Icons:** Standardizing on Lucide ensures uniform stroke weight (1.75), clean 24x24 geometry, and complete tree-shaking (only used icons are bundled). Domain-specific icons (`Eye`, `Landmark`, `Fingerprint`, `Briefcase`, `Database`, `Code2`) create an immediate visual identity for each project.
  - **Animations:** Motion provides declarative physics without manual CSS keyframe spaghetti. Every interaction includes explicit `useReducedMotion()` fallbacks, ensuring complete compliance with accessibility guidelines. In automated Axe tests, settling delays prevent transient semi-opaque frames from creating contrast false positives.

## 2026-10-17: Hero Portrait Responsive Architecture & WCAG Contrast Remediation

- **Decision:** Align `.hero-portrait-stage` selector across tablet (`<= 1080px`) and mobile (`<= 440px`) breakpoints in `src/styles/global.css`. Relocate mobile floating badge `top` offset to 48px (beneath the developer window bar), scale code pill dimensions for narrow viewports, add `< 360px` query to prevent badge collision on ultra-narrow viewports, and harden `.window-live-pill` and `.stat-badge-sub` text contrast to `#065f46` (light mode, 6.88:1) and `#34d399` (dark mode, 9.4:1).
- **Rationale:** Resolves an orphaned CSS selector mismatch where responsive constraints were silently skipped on mobile, prevents floating badges from obscuring the developer window header and overlapping each other on 320px screens, and ensures strict compliance with axe-core WCAG 2.1 AA audits across all viewports.

## 2026-10-17: PostgreSQL Architecture Verification & Bidirectional Repeated Scroll Animations

- **Decision:**
  1. Synchronized all portfolio project data models (`src/data/portfolio.ts`) to accurately reflect PostgreSQL across all backend database systems: BananaVision (PostgreSQL), Cebu City Government Portal (PostgreSQL `pdo_pgsql`), Biometric Fingerprint Attendance (PostgreSQL with `Npgsql` & EF Core), SupremeShare SSG Equipment Borrowing Tracker (PostgreSQL with `Npgsql` & EF Core), and NCIP Region VII (PostgreSQL relational database via PDO). Removed legacy MySQL references from data models and skill sets.
  2. Configured all `whileInView` animation viewports across `Hero.tsx`, `Work.tsx`, `ProjectCard.tsx`, `About.tsx`, and `Contact.tsx` to `viewport={{ once: false, amount: 0.12 - 0.15 }}` with responsive pair-staggered delays.
- **Rationale:**
  1. Verification across all 5 workspace repositories confirmed that Lawrence Ramirez utilizes PostgreSQL as the primary relational database engine across all production platforms.
  2. Disabling `once: true` ensures that as users scroll down or scroll back up repeatedly throughout the application, entrance animations smoothly re-trigger rather than remaining static after the first scroll pass, creating an organic, dynamic editorial feel while maintaining full reduced motion (`prefers-reduced-motion`) compliance.

## 2026-10-17: Empirical Keyword Verification & Skillset Realignment

- **Decision:**
  1. Audited all 5 backend workspaces (`BananaVision`, `Cebu-City-Government-Replica-Website`, `Equipment-Borrowing-Tracker-System-for-SSG`, `Fingerprint-Scanner-Attendance`, `NCIP-REGION7-Indigenous-People-Information-and-Tracker`) against `src/data/portfolio.ts` and `index.html`.
  2. Removed `Docker` from `skillGroups`: Empirical scanning verified 0 Dockerfiles or container manifests across all 5 repositories.
  3. Realigned `skillGroups` and project repository keywords strictly into the 4 standard engineering pillars: `Programming Languages`, `Frameworks & Libraries`, `Databases`, and `Methodologies & Concepts` (e.g. Computer Vision, IoT & Hardware Telemetry, Biometric Identification, Hardware Integration, Role-Based Access Control (RBAC), Web Accessibility (WCAG 2.1 AA), OWASP Security Hardening, Inventory Tracking, Government Informatics, Data Visualization, Design Systems, Tri-Tool AI Knowledge System), referencing online senior portfolio best practices.
  4. Added verified SEO `<meta name="keywords" ...>` tag to `index.html`.
  5. Implemented interactive 4-pillar badge visual indicators on all project cards (`ProjectCard.tsx`), dual-tier domain and pillar filter controls (`Work.tsx`), and connected the About toolkit skill buttons to smoothly filter Work projects (`App.tsx`).
- **Rationale:**
  Grounds the developer skillset in actual source-code evidence rather than unverified industry buzzwords, properly categorizes distinctive hardware and AI accomplishments, and delivers a dynamic, accessible UI/UX where visitors and recruiters can intuitively explore projects across all four core pillars of software engineering.

## 2026-10-18: Creative & Accessible Engineering Animation Suite Implementation

- **Decision:**
  1. Implemented ambient floating code symbols (`FloatingParticles.tsx`) drifting upward in the Hero section background rendered via SVG text primitives for automated accessibility parser compliance (WCAG 1.4.3 decorative exception).
  2. Implemented continuous CSS sliding marquee ribbon (`TechMarquee.tsx`) highlighting core technical disciplines and active capabilities with pause-on-hover and reduced-motion fallback.
  3. Implemented engineering-themed geometric background decorations (`FloatingGeometry.tsx`) drifting across the About section with subtle rotational drift.
  4. Implemented `PrinciplesGrid` sub-component in `About.tsx` with staggered wave reveal animations and mouse-tracking spotlight lighting.
  5. Added hardware-accelerated 3D magnetic tilt effect on `.hero-portrait-card` on mouse move, and mouse-tracking spotlight on the About `.skills-panel`.
  6. Added numeric ramp counter animation (`AnimatedCounter`) counting from 0 to 6 on the Hero pedestal stat badge.
  7. Added alternating horizontal slide-in entrance reveals (-18px / +18px) with cubic-bezier physics on `ProjectCard.tsx`.
  8. Enriched section headings with pulsing orbital indicator dots and contact CTA with specular shimmer sweeps and copy-success bounce micro-interactions.
  9. Added comprehensive `prefers-reduced-motion: reduce` CSS overrides disabling all drifts, particles, shimmers, and 3D tilts, maintaining 100% WCAG 2.1 AA compliance and passing all Playwright responsive tests without layout shift or horizontal overflow.
- **Rationale:**
  Elevates the portfolio's visual impact, creativity, and modern appeal while preserving the existing warm editorial typography and strict WCAG 2.1 AA accessibility standards.

## 2026-10-18: Multi-Plane 3D, Physics Simulations & Scroll-Triggered Storytelling Architecture

- **Decision:**
  1. **3D Elements & Dimensional Depth**: Implemented multi-plane 3D spatial perspective (`transform-style: preserve-3d; perspective: 1200px`) across all project cards with staggered `translateZ` planes (mock window at 24px, code badge at 36px, stacked sheets at 10px-36px, orbital telemetry at 42px) combined with interactive mouse-coordinate card tilt and dynamic specular light glare.
  2. **Physics Simulations**: Built `Magnetic.tsx` using Framer Motion spring physics (`stiffness: 350, damping: 18, mass: 0.6`) that magnetically attracts interactive controls (Hero primary CTA and Contact copy button) towards the cursor and snaps back with elastic oscillation.
  3. **Scroll-Triggered Storytelling**: Implemented `StorylineRail.tsx`, a fixed narrative HUD tracking the visitor's journey across 5 chronological engineering chapters (`01 Inception`, `02 Disciplines`, `03 Systems`, `04 Craft`, `05 Dispatch`) with dynamic active beacon highlighting and click-to-glide chapter navigation.
  4. **Fluid Motion & Transitions**: Integrated Framer Motion shared `layoutId` pills (`categoryActiveIndicator`, `pillarActiveIndicator`) on domain and pillar filter buttons in `Work.tsx`, eliminating layout jumps and delivering physical spring-animated tab switching.
  5. Fully suppressed under `prefers-reduced-motion: reduce` and responsive viewport gates (>1360px for the rail) with 0 horizontal overflow and 0 Axe WCAG 2.1 AA violations.
- **Rationale:**
  Directly addresses modern interactive digital experience paradigms (motion, 3D elements, physics simulations, and scroll-triggered storytelling) while anchoring every interaction specifically to Lawrence Ramirez's full-stack, edge AI, and biometric engineering narrative.

## 2026-11-02: Stack Tag Streamlining & HMR Configuration

- **Decision:**
  1. Removed redundant PostgreSQL and Role-Based Access Control (RBAC) entries from per-project echnologies arrays; retained both in the global skillGroups (Databases / Methodologies) so each appears once.
  2. Added explicit server.hmr: { overlay: true } to ite.config.ts to surface runtime errors during development.
  3. Aligned AGENTS.md to BananaVision structure; documented configured MCPs and installed skills; synced .codex and .agents/workflows.
- **Rationale:** Per-card tags should emphasize differentiating technologies; ubiquitous stack belongs in the global skills section. HMR overlay improves DX during React/Vite development.

## 2026-11-02: Accessibility Verification Sprint Completed

- **Decision:**
  1. Automated axe-core audit (npm run test:ui): PASS - 5 widths, 0 WCAG 2.1 AA violations, 200% zoom reflow, reduced motion, no page errors.
  2. Dark-theme axe audit (custom Playwright + AxeBuilder): 0 violations at 375 and 1440.
  3. Keyboard-only navigation verified: StorylineRail uses native <a>; Work filter bars use native <button role="tab">; skip link verified.
  4. Screen reader interpretation verified by markup/ARIA inspection: AnimatedCounter in aria-hidden stat card; aria-live="polite" banner in Work.
  5. Documented via codex-security, context7 (WCAG ARIA live region), UI/UX Pro Max, Superpowers, and Anthropic skills.
- **Rationale:** Satisfies the accessibility items from the comprehensive code review; all checks pass without source changes.

## 2026-11-02: OpenCode MCP Server Recovery

- **Decision:**
  1. `codex-security` failed to start because its command path contained spaces and OpenCode spawns local MCP processes with `shell: true` on Windows, leaving the path unquoted (MODULE_NOT_FOUND). Copied `server.mjs` + compressed chunks to a space-free path `C:\\mcp\\codex-security\\` and pointed the config there.
  2. `github` and `context7` exceeded the default 5 s fetch timeout; added `timeout: 30000`.
- **Rationale:** Restores all four configured MCP servers (icm, codex-security, context7, github) to connected status, verified via `opencode mcp list`.

## 2026-11-02: Vercel Deployment Preparation

- **Decision:** Add `vercel.json` (Vite build/output/install, SPA rewrite, security + immutable asset cache headers) and `.vercelignore` (excludes docs/tests/scripts/History/markdown/artifacts). No environment variables or secrets required.
- **Rationale:** Enables one-click Vercel import/deploy of the static portfolio; keeps repository-only artifacts out of the deployment bundle. `noindex` meta retained until final content is confirmed.

## 2026-11-11: High-Craft Editorial UI/UX Redesign & Elimination of AI Visual Tropes

- **Decision:**
  1. **Color & Surface Architecture (`src/styles/tokens.css`):** Replaced cool slate/neon-blue tokens, multi-stop cyan/indigo/pink gradients, and heavy glowing drop shadows (`--color-glow`) with a restrained, high-craft dual-mode palette: Warm Editorial Light (`#f8f7f4` paper canvas, `#ffffff` surface, `#f2f0ec` subtle surface, `#111113` ink, `#52525b` muted, `#1d4ed8` cobalt accent) and Deep Architectural Dark (`#09090b` carbon canvas, `#111114` surface, `#18181c` hover surface, `#f4f4f5` foreground, `#a1a1aa` muted, `#60a5fa` / `#2563eb` cobalt accents), separated by crisp `1px` structural hairlines (`rgba(0,0,0,0.09)` light / `rgba(255,255,255,0.08)` dark).
  2. **Three-Tier Typography (`src/styles/tokens.css`, `src/styles/global.css`):** Established `--font-display` (`Inter` / geometric system sans with `-0.025em` to `-0.035em` tracking), `--font-body` (`16px–16.5px`, `1.65` line-height, `60ch–65ch` measure), and `--font-mono` (`JetBrains Mono` / system monospace with `tabular-nums`). Removed gradient text clipping and spinning asterisk animations on headings.
  3. **Removal of Decorative AI Clutter (`App.tsx`, `Hero.tsx`, `About.tsx`, `Contact.tsx`):** Disconnected `FloatingParticles`, `FloatingGeometry`, `TechMarquee`, `StorylineRail`, and `Magnetic`; replaced the simulated macOS terminal window bar, floating glassmorphic portrait badges, and fake code pill in `Hero.tsx` with a clean architectural `<figure>` specification frame and metadata strip.
  4. **Editorial Case-Study Split-Row Ledger (`Work.tsx`, `ProjectCard.tsx`):** Replaced the 2-column row-spanning card grid, 3D mouse-tilt perspective distortion, cursor-following radial glare, and rainbow-tinted pillar badges with full-width asymmetric split rows (`minmax(280px, 0.92fr) 1.28fr`), structured engineering contribution lists, and uniform monospace stack tags.
  5. **Engineering Domains Ledger & Specification Matrix (`About.tsx`, `Contact.tsx`, `Header.tsx`):** Replaced the 3-card spotlight `PrinciplesGrid` with a structured architectural ledger, formatted skills as a numbered specification matrix, added a functional accessible mobile navigation drawer in `Header.tsx`, and eliminated `opacity: 0` scroll-gating so all content is immediately visible and audited by Axe-core across both themes.
- **Rationale:** Eliminates generic AI-template visual tropes while strictly preserving all real project content, links, sanitization boundaries, local system fonts, and WCAG 2.1 AA compliance across Light and Dark modes.

## 2026-11-11: Cross-Repository Evidence Audit of "Stack & Methodologies" and "The Toolkit"

- **Decision:**
  1. **Cross-Repository Source & Manifest Audit:** Inspected actual files, manifests (`package.json`, `requirements.txt`, `pyproject.toml`, `composer.json`, `.csproj`, `.ino`), database schemas (`.sql`, `.pgsql`, `.sqlite`, Alembic migrations), and code across all 6 repositories (`Website Portfolio`, `BananaVision`, `Cebu-City-Government-Replica-Website`, `Fingerprint-Scanner-Attendance`, `Equipment-Borrowing-Tracker-System-for-SSG`, and `NCIP-REGION7-Indigenous-People-Information-and-Tracker`).
  2. **Removed Unverified & Filler Items:** Removed `Firebase` (0 matches across all 5 project repositories), `TimescaleDB` (not used in `BananaVision` PostgreSQL 17 DDL), `Tri-Tool AI Knowledge System` (internal AI assistant workflow jargon), `Hardware Integration` (redundant), `Inventory Tracking` (generic use-case filler), and `Government Informatics` / `Civic Tech` from tag lists (redundant with project category headers).
  3. **Added Verified Omissions:** Added `C++ (Arduino)` (`BananaVision/arduino/dht22_sensor/dht22_sensor.ino`), `Tailwind CSS`, `Bootstrap 5`, `Radix UI`, `SQLAlchemy`, `Npgsql`, `Pydantic`, `Alembic`, `BCrypt.Net`, `PyTorch`, `OpenCV`, `PySerial`, `Leaflet.js`, `Recharts`, `Pytest`, `SQLite` (`Cebu City Portal` WAL fallback & `BananaVision` test isolation), `MySQL` (`Cebu City Portal` `pdo_mysql`), `Repository & Service Pattern`, `Stored Procedures & Triggers`, `Real-Time WebSockets`, `Geospatial Mapping (GIS)`, and `OAuth 2.0 & Session Security`.
  4. **Section Differentiation & Regression Coverage:** Differentiated **Stack & Methodologies** (`About.tsx` 4-domain architectural ledger + `ProjectCard.tsx` per-project stack & methodologies tags) from **The toolkit** (`About.tsx` 5-category specification matrix), and added unit tests in `tests/portfolio.test.ts` verifying that all 54 toolkit items match at least one featured project filter in `#work`.
- **Rationale:** Ensures every single technology and methodology displayed in the portfolio is empirically backed by real repository implementation files and that interactive filtering works across 100% of the toolkit.

## 2026-11-11: Hero Engineer Portrait (`FIG. 01 // ENGINEER PROFILE`) Regeneration, Formal Tuxedo Attire & Anatomical Neck/Collar Alignment

- **Decision:**
  1. **Commit `7160ac0b69a255978e56a99987ab51a2cf20e078` Editorial Studio Portrait Restored:** Restored the exact `1:1` (`1024x1024`) head-and-shoulders studio portrait assets of Lawrence Ramirez byte-for-byte from git commit `7160ac0b69a255978e56a99987ab51a2cf20e078` (`Refine hero portrait and attire`), featuring his oval facial structure, natural skin texture, warm closed-mouth smile, and dark-black upward-textured hair, dressed in a tailored black tuxedo jacket with satin-trimmed peak lapels, crisp white formal dress shirt, and black silk bow tie against a `#141619` dark slate-charcoal backdrop.
  2. **Anatomical Neck & Collar Correction:** Resolved vertical neck elongation and eliminated the right-side lateral neck bulge above the right collar tip by aligning the formal tuxedo collar and shoulder assembly directly to the chin anchor `(520, 645) -> (517, 600)` with a `0.934` horizontal collar-to-jaw scale factor (`254px / 272px`) and `0.891` vertical compaction factor. This seats the left and right white collar points symmetrically against the jawline at `(390, 582)` and `(644, 582)` (`18px` above the chin bottom `y = 600`) with zero collar gaping or neck bulging.
  3. **Multi-Resolution Asset Replacement (`public/`):** Replaced `public/lawrence-profile.png` (`1024x1024` PNG), `public/lawrence-profile-original.png` (`1024x1024` PNG), and all responsive WebP `<picture>` derivatives (`public/lawrence-profile-920.webp` at `920x920`, `public/lawrence-profile-460.webp` at `460x460`, and `public/lawrence-profile-100.webp` at `100x100` for the `About.tsx` signature avatar) using Lanczos resampling.
- **Rationale:** Ensures the `FIG. 01 // ENGINEER PROFILE` card, `About.tsx` signature avatar, and OpenGraph/Twitter social preview metadata retain the exact `7160ac0` portrait face and formal tuxedo attire with rested, bag-free eyes and balanced front studio illumination.

## 2026-11-12: Six Structured Website Sections & Validated Contact Me Form

- **Decision:**
  1. **Six Semantically Marked-Up Sections & Navigation (`Header.tsx`, `App.tsx`, `Hero.tsx`, `Work.tsx`, `Experience.tsx`, `About.tsx`, `Education.tsx`, `Contact.tsx`):** Organized `<main id="main">` into six clearly separated `<section>` landmarks (`#home`, `#portfolio`, `#experience`, `#skills`, `#education`, `#contacts`) with backward-compatible anchor spans (`#hero`, `#work`, `#about`, `#contact`) and full header navigation + scroll-spy active section tracking.
  2. **Honest Structured Placeholder Data for Experience & Education (`src/data/portfolio.ts`, `Experience.tsx`, `Education.tsx`):** Added typed `ExperienceItem[]` and `EducationItem[]` structures with `placeholder: true` flags that render an explicit `Details coming soon` badge alongside structured responsibilities, technologies, and academic focus areas without fabricating unverified employers or institutions.
  3. **Accessible, Validated Contact Me Form & Configurable Transport (`src/lib/contact.ts`, `Contact.tsx`):** Implemented `validateContactForm`, `sanitizeContactInput`, `resolveContactEndpoint`, `buildSafeMailtoUrl`, and `submitContactForm` supporting optional JSON `POST` delivery to `import.meta.env.VITE_CONTACT_ENDPOINT` (accepting only safe same-origin `/...` paths or `safeWebUrl`-validated HTTPS URLs) and falling back cleanly to an injection-safe `mailto:` draft to `lawrenceramirez626@gmail.com`.
- **Rationale:** Delivers complete, navigable portfolio architecture across all 6 core sections and an interactive Contact Me form while upholding strict security sanitization, zero external dependencies, and WCAG 2.1 AA accessibility across all responsive viewports.

## 2026-11-12: Refactor from Single-Page Vertical Scroll to Isolated Tab-Based Pages

- **Decision:**
  1. **Isolated Tab-Page Rendering (`src/lib/router.ts`, `src/App.tsx`):** Decoupled the stacked single-page layout so `<main id="main" className="page-main">` renders only the currently active tab (`home`, `portfolio`, `experience`, `skills`, `education`, or `contacts`).
  2. **History API & Direct URL Resolution (`src/lib/router.ts`, `src/components/Header.tsx`):** Removed the vertical `scroll` listener in `Header.tsx` and bound the active tab indicator (`aria-current="page"` and `.is-active` bold text + blue bottom bar) strictly to `activeTab`. Synchronized tab switches with `window.history.pushState`, `popstate`, and `hashchange`, resetting window scroll position to `(0, 0)` on each transition and defaulting `/` to `home`.
  3. **Cross-Tab CTA Wiring & Per-Page Heading Hierarchy (`Hero.tsx`, `SectionHeading.tsx`, `ProjectCard.tsx`, `Experience.tsx`, `About.tsx`, `Education.tsx`, `Contact.tsx`):** Wired internal CTAs (`Explore selected work`, `Get in touch`, `INDEX 01–05`, brand wordmark, and interactive skill tags in `Experience`/`Skills`) to switch tabs directly, and structured each isolated tab page with a single `<h1>` and sequential `<h2>` (`<h3>`) subheadings so every tab passes Axe WCAG 2.1 AA and `best-practice` audits with 0 violations.
- **Rationale:** Eliminates unwanted vertical stacking where selecting a navbar tab scrolled past other sections, giving each of the 6 navigation tabs (`Home`, `Portfolio`, `Experience`, `Skills`, `Education`, `Contacts`) its own clean, dedicated page view while preserving the persistent header, theme toggle state, and Contact Me form.

## 2026-11-12: Cebu Technological University - Main Campus & Don Vicente Rama Memorial National High School Education Records

- **Decision:**
  1. **Added Cebu Technological University - Main Campus Record (`src/data/portfolio.ts`):** Added the reverse-chronological primary higher-education entry (`id: 'education-01'`, `period: '2023 – 2027'`, `location: 'Cebu City, Philippines'`) for **Cebu Technological University - Main Campus** (`degree: 'Bachelor of Science in Information Technology (BSIT)'`, `track: 'Bachelor of Science in Information Technology (BSIT) · College of Computer, Information and Communications Technology'`, `honors: 'CHED TDP-TES Scholar'`, `scholarship: 'CHED TDP-TES Scholar — Commission on Higher Education (Tulong Dunong Program / Tertiary Education Subsidy)'`, `gpa: '1.48 Current GWA'`), highlighting the `1.48 Current GWA`, active `CHED TDP-TES` scholarship, and that all production software systems and AI builds showcased in the portfolio were architected, developed, and shipped during this tenure.
  2. **Preserved DVRMNHS Record (`src/data/portfolio.ts`):** Strictly preserved **Don Vicente Rama Memorial National High School (`2017 – 2023`)** as the second chronological entry (`id: 'education-02'`) with its `STEM` strand, `SPFL — Special Program in Foreign Language (Spanish Language · JHS 2017 – 2020)` section, `With High Honors` distinctions (`97.3% General Average` in SHS and `96.5% General Average` in JHS), `2nd Place — Life Science Category Research Presentation (STEM Research)`, and `Consistent Honor Student` record.
  3. **Official University & School Seal Assets (`public/ctu-logo.png`, `public/ctu-logo.webp`, `public/ctu-logo.jpg`, `public/dvrmnhs-logo.png`, `public/dvrmnhs-logo.webp`):** Flood-filled the outer white corners of the official `1024x1024` CTU circular seal (`CTU_new_logo.jpg`) to transparent RGBA while preserving the outer gold/blue ring and inner white book pages (`FOUNDED 1911`), exporting `512x512` PNG and WebP assets alongside the preserved DVRMNHS seal.
  4. **Editorial Card & Seal Presentation (`src/components/Education.tsx`, `src/styles/global.css`):** Styled `.education-grid` as a full-width reverse-chronological stack (`grid-template-columns: minmax(0, 1fr)`), rendering `.education-badges`, `.education-logo-frame` (`<picture>` with `width={72}`, `height={72}`, `loading="lazy"`, `decoding="async"`, `aspect-ratio: 1 / 1`, `object-fit: contain`), and `.education-specs` (`PROGRAM & COLLEGE` / `TRACK / STRAND (SHS)`, `SCHOLARSHIP DISTINCTION` / `SPECIAL PROGRAM (JHS · 2017 – 2020)`, and `ACADEMIC STANDING & GWA` / `DISTINCTION & AVERAGE`).
- **Rationale:** Presents Lawrence Ramirez's complete collegiate (CTU Main Campus) and secondary (DVRMNHS) academic credentials and official seals in reverse-chronological order with zero CLS and WCAG 2.1 AA contrast across Light and Dark modes.

## 2026-11-12: Cisco Networking Academy — Introduction to Cybersecurity Certification & Preview Modal

- **Decision:**
  1. **Added Typed `CertificationItem[]` Data Model (`src/data/portfolio.ts`):** Added `CertificationItem` and `export const certifications: CertificationItem[]` featuring Lawrence Ramirez's verified **Cisco Networking Academy — Introduction to Cybersecurity** credential (`issuedDate: '05 May 2026'`, `credentialId: 'fda401a8-5c7c-4dc7-adc1-81a9ca5eea90'`, `signatory: 'Lynn Bloomer — Director, Cisco Networking Academy'`).
  2. **High-Resolution Certificate Asset Rendering (`public/certificates/`):** Rendered the official PDF certificate (`media_1794424792164_9c4594ae.pdf`) to `2000×1355` PNG (`public/certificates/cisco-introduction-to-cybersecurity.png`) and WebP (`public/certificates/cisco-introduction-to-cybersecurity.webp`) alongside the PDF (`public/certificates/cisco-introduction-to-cybersecurity.pdf`).
  3. **Editorial Certification Card & Accessible Inspection Modal (`src/components/Education.tsx`, `src/styles/global.css`):** Added the `04.1 / VERIFIED TECHNICAL CERTIFICATIONS` subsection below `.education-grid` with a 2-column `.certification-card`, a `Copy ID` button for `fda401a8-5c7c-4dc7-adc1-81a9ca5eea90`, and a keyboard-accessible (`Escape` key, backdrop click, `Close` button) full-resolution certificate preview modal.
- **Rationale:** Showcases verified technical certifications alongside collegiate and secondary academic records with full visual proof and WCAG 2.1 AA compliance.

## 2026-11-12: Hero Portrait (`FIG. 01 // ENGINEER PROFILE`) Edge De-Fringing & Alpha Matte Decontamination

- **Decision:**
  1. **Root-Cause Diagnosis of White Hair Tips & Facial/Ear Edge Halos:** Traced `public/lawrence-profile.png` across git commits `06f84fe`, `39f2850`, `2c969b1`, and `7160ac0`. The 1–4px white/silver edge halos along the left temple/sideburn (`x = 310..335, y = 175..345`), upper-right crown flyaway (`x = 650..668, y = 124..135`), right sideburn tips (`x = 682..705, y = 230..350`), left ear outer rim/lobe (`x = 318..355, y = 365..495`, peaking at `RGB(195, 177, 173)`), right earlobe bottom (`x = 685..712, y = 460..488`), and lower left/right neck edges (`y = 550..585`) originated in commit `06f84fe`, where the subject head was segmented from a bright-background photo and composited over the dark `#141619` studio backdrop without boundary color decontamination. In addition, shifting the tuxedo collar upward by `45px` in commit `7160ac0` left a 2–3px serrated edge (`lum = 64..73`) along the right shoulder slope (`x = 718..755, y = 668..678`).
  2. **2D Boundary Color Decontamination & Edge Feathering:** Applied targeted 2D Euclidean distance-field (`distance_transform_edt`) and normalized Gaussian convolution boundary decontamination strictly to the outer `1.62%` silhouette perimeter pixels while locking `100%` of the interior face oval (`0.0000` pixel delta across eyes, eyebrows, nose, mouth, cheeks, forehead, skin texture, and tuxedo bowtie).
  3. **Synchronized Multi-Resolution Asset Regeneration (`public/`):** Regenerated `public/lawrence-profile-original.png` (`1024x1024`), `public/lawrence-profile.png` (`1024x1024`), `public/lawrence-profile-920.webp` (`920x920`), `public/lawrence-profile-460.webp` (`460x460`), and `public/lawrence-profile-100.webp` (`100x100`) using Lanczos resampling.
- **Rationale:** Eliminates all bright cutout halos, white hair ends, and ear/neck/shoulder edge artifacts at 100%–200% zoom while preserving the exact `7160ac0` facial identity, balanced studio lighting, and formal tuxedo attire.

## 2026-11-13: In-Page Anchors Must Not Reset the Active Tab (Skip Link & Back-to-Top) & PR Secret-Scan Permission

- **Decision:**
  1. **Skip link keeps the current tab (`src/App.tsx`, `src/lib/router.ts`):** The `Skip to content` link (`href="#main"`) now focuses `<main>` through a ref instead of changing the URL hash. Added `isInPageAnchorHash()` so `hashchange`/`popstate` ignore any fragment that is not a tab route.
  2. **Back-to-top keeps the tab URL (`src/components/BackToTop.tsx`):** Removed the `pushState('#home')` call; the link `href` now follows `activeTab` via `getTabHref()`.
  3. **Secret scanning on pull requests (`.github/workflows/ci.yml`):** Granted the `secret-scan` job `pull-requests: read` because `gitleaks-action` lists the pull request's commits.
- **Rationale:** After the tab refactor, `#main` was parsed as an unknown tab route, so activating the skip link on any non-Home tab sent keyboard users back to Home, and Back-to-top rewrote the URL to `#home` while another tab stayed visible (a reload or shared link then opened Home). The Gitleaks job failed with HTTP 403 on every pull request, which kept all Dependabot PRs red. See [[Testing and Accessibility]] and [[Components and Layout]].

## 2026-11-13: Portfolio Improvement Pass (Performance, Accessibility, Sharing, Resilience)

- **Decision:**
  1. **WebP screenshots:** Added full-resolution WebP copies of the five project screenshots (5.05 MB of PNG down to 429 KB in total) served through `<picture>` with the PNG as fallback; only the first card loads eagerly. A first pass used 1280px copies, but the 16:9 `object-fit: cover` crop made them visibly soft on tablets and large phones, so they were regenerated at native size.
  2. **Tab pages behave like pages:** Per-tab document titles (`getTabDocumentTitle`), and tab switches use `behavior: 'instant'` because the global `scroll-behavior: smooth` otherwise animated a long scroll through the new page.
  3. **Certificate modal focus:** Focus moves to Close on open, is trapped while open, and returns to the trigger on close.
  4. **Back-to-top landmark:** Moved inside `<main>`; it was page content outside any landmark whenever visible. Changed `.page-main > .section:last-child` to `:last-of-type` so the final section still drops its bottom border.
  5. **ErrorBoundary:** A render error in one tab no longer blanks the whole site.
  6. **ScrollProgress without `motion`:** Rewritten with `requestAnimationFrame` and a CSS transition plus a small `usePrefersReducedMotion` hook; the production JS bundle fell from about 447 kB to 307 kB (140 kB to 94 kB gzip). The `motion` package stays installed because the retained, unused legacy components still import it.
  7. **Absolute sharing URLs:** A Vite `transformIndexHtml` plugin uses Vercel's `VERCEL_PROJECT_PRODUCTION_URL` to make `og:image` / `twitter:image` absolute and add `og:url` and a canonical link; `public/robots.txt` added.
  8. **Review follow-ups (independent multi-reviewer pass, each finding confirmed by two verifiers):** history entries now record their tab (`{ tab }` via `replaceState`) so Back/Forward to a non-tab hash such as `/#main` restores the right tab (a regression from the skip-link fix); `ErrorBoundary` only clears an error that predates the current update, so a failing tab renders and logs once instead of twice; the certificate modal body is a focusable scroll region so the focus trap no longer blocks keyboard scrolling.
- **Rationale:** Faster loads on mobile data, correct browser-tab and history titles, WCAG 2.1 AA focus handling for the modal, and link previews that show the portrait on social platforms. See [[Architecture]], [[Components and Layout]] and [[Testing and Accessibility]].

## 2026-11-13: Dependabot Updates Applied Directly on `master`

- **Decision:** Applied the three grouped Dependabot updates (CI actions `checkout` v7, `setup-node` v7, `gitleaks-action` v3; npm minor/patch bumps for Vite 8.3.6, `@vitejs/plugin-react` 6.2.1, Playwright 1.65, axe 4.14, `lucide-react` 1.69, `motion` 14.9.1, `@vercel/speed-insights` 2.1) as owner-authored commits instead of merging the bot branches.
- **Rationale:** The actions PR branch had been rebased onto a commit that was later rewritten out of `master` history, so merging it would have reintroduced that commit. `gitleaks-action` v2 runs on the retired Node 20 runtime. All unit, type, build, format and browser/axe checks passed on the new versions, and the actions PR's own CI run passed on the same action versions. See [[Testing and Accessibility]].

## 2026-11-26: Student Early-Career Experience State & Portfolio-Wide Framing Alignment

- **Decision:**
  1. **Removed Placeholder Employment Cards (`src/data/portfolio.ts`):** Cleared the two `placeholder: true` (`Timeline coming soon`) mock entries from `experiences` (`export const experiences: ExperienceItem[] = []`), keeping the `ExperienceItem` schema and `#experience` tab route intact for future OJT/internship and industry roles.
  2. **Editorial Student / Early-Career Readiness Card (`src/components/Experience.tsx`, `src/App.tsx`, `src/styles/global.css`):** Rendered `.experience-empty-card` (`EXP-00 / EARLY-CAREER STATUS`) whenever `experiences.length === 0`, clearly stating `Formal Work Experience: Not Yet Available — Currently a Student` (BSIT at Cebu Technological University – Main Campus, `2023 – 2027`, CHED TDP-TES Scholar, `1.48 Current GWA`), openness to **OJT / internships, junior software roles, and collaborative engineering projects**, 3 structured specification cells, and `onNavigate`-wired CTAs to `#portfolio` (5 engineered systems), `#education`, and `#contacts`, while preserving the `<ol className="experience-ledger">` code path when `experiences.length > 0`.
  3. **Portfolio-Wide Recruiter-Ready Consistency Pass (`Hero.tsx`, `About.tsx`, `Work.tsx`, `Contact.tsx`, `Footer.tsx`, `src/lib/router.ts`, `index.html`, `README.md`):** Aligned role framing, document titles, Open Graph / Twitter metadata, Hero status (`Open to internships & junior roles`), Contact availability/placeholders, stale repository count in `About.tsx` (`six production repositories` -> `5 engineered repositories`), and stale single-page copy in `Work.tsx` (`in the specification matrix below` -> `in the Skills tab`).
- **Rationale:** Replaces filler `"Timeline coming soon"` employment cards with transparent, high-credibility early-career framing backed by verifiable systems and academic credentials, avoiding any implication of prior corporate employment while giving recruiters immediate pathways to proof of work. See [[Components and Layout]] and [[Testing and Accessibility]].

## 2026-11-28: Added CebuCare Medical Center & PELEC2 Midterm Portfolio Case Studies

- **Decision:**
  1. **Added Projects `06` & `07` (`src/data/portfolio.ts`):** Added **CebuCare Medical Center — Healthcare Portal & Appointment System** (`id: 'project-06'`, `https://github.com/RoronoaZoro1206/CebuCare`) and **PELEC2 Midterm — Personal Biography & Academic Portfolio** (`id: 'project-07'`, `https://github.com/RoronoaZoro1206/PELEC2_Ramirez_Lawrence_Midterm`) to `projects` and `profile.socialLinks`, bringing featured systems from 5 to 7 and populating the `Frontend Architecture` domain filter (`2` matches).
  2. **Live `16:9` Hero Screenshots (`public/images/CebuCare.{png,webp}`, `public/images/Pelec2Midterm.{png,webp}`):** Captured live `1552×873` (`16:9`) desktop hero views via Playwright + Chrome Remote Debugging (`CebuCare`: `82.7 KiB` WebP / `980.9 KiB` PNG; `Pelec2Midterm`: `41.7 KiB` WebP / `389.9 KiB` PNG) with exact pixel-dimension parity and zero `object-fit: cover` clipping inside `ProjectCard`.
  3. **Toolkit & Pillar Alignment (`src/data/portfolio.ts`, `src/lib/pillars.ts`, `index.html`):** Added verified stack items (`Node.js`, `Express`, `node-postgres (pg)`, `Helmet`, `Service Worker`, `Factory & Singleton Patterns`, `REST API Architecture`, `Content Security Policy (CSP)`) and padded project index formatting (`String(...).padStart(2, '0')` in `Hero.tsx` and `ProjectCard.tsx`).
- **Rationale:** Expands the portfolio with two verified web engineering repositories—showcasing formal vanilla ES-module design patterns + Node/Express/PostgreSQL backend architecture alongside accessible zero-dependency static web engineering—while maintaining 100% WebP asset parity and toolkit filter invariants. See [[Components and Layout]] and [[Design System]].

## 2026-11-29: Added Monthsary Encrypted Anniversary Keepsake Case Study (`project-08`)

- **Decision:**
  1. **Added Project `08` (`src/data/portfolio.ts`):** Added **Monthsary — Encrypted Anniversary Keepsake, Lightbox & Procedural Bouquet** (`id: 'project-08'`, `https://github.com/RoronoaZoro1206/monthsary`) to `projects` and `profile.socialLinks`, bringing featured repositories from 7 to 8 (`Frontend Architecture`: `3` matches) and adding `HTML5 Canvas` and `Web Crypto API (AES-GCM)` to `skillGroups`, `pillars.ts`, and `index.html` keywords.
  2. **Live `16:9` Privacy-Respecting Keypad Hero Screenshot (`public/images/Monthsary.{png,webp}`, `images/Monthsary.png`):** Captured the live `1552×873` (`16:9`) `Our Anniversary Key` (`MM / DD / YY` keypad gate) landing view via Playwright + Chrome Remote Debugging with exact PNG/WebP pixel-dimension parity, showcasing the authentication UI without exposing private unlocked content on the public portfolio.
- **Rationale:** Showcases client-side Web Crypto (`PBKDF2-HMAC-SHA256` + `AES-256-GCM`) vault security, timezone-invariant `Asia/Manila` (`UTC+08:00`) `03/30/2027` anniversary readiness state logic, procedural HTML5 2D Canvas rendering, and WCAG 2.1 AA media optimization alongside the existing systems portfolio. See [[Components and Layout]].

## 2026-12-01: Theme-Adaptive Circular Cursor Follower Ring (`CursorFollower.tsx`)

- **Decision:**
  1. **GPU-Composited 2-Layer Ring (`src/components/CursorFollower.tsx`, `src/lib/motion.ts`, `src/App.tsx`):** Added a lightweight top-level `CursorFollower` rendering a `32px` hollow circular ring (`1.5px` border, transparent center) centered around the native cursor (`cursor: none` is never used). Tracking runs via frame-rate-independent `requestAnimationFrame` linear interpolation (`stepCursorPosition`) that parks (`rafId = 0`) once settled within `0.15px`, mutating `transform: translate3d(...)` on an outer `0×0` fixed container while inner `.cursor-follower-ring` handles centering, hover/press scaling, and opacity transitions without fighting `rAF` or triggering React re-renders.
  2. **Light & Dark Theme Tokens (`src/styles/tokens.css`, `src/styles/global.css`):** Added `--cursor-ring-size`, `--cursor-ring-color` (`rgba(17, 17, 19, 0.78)` in Light mode; `rgba(244, 244, 245, 0.78)` in Dark mode), `--cursor-ring-hover-color`, `--cursor-ring-hover-bg`, and `--cursor-ring-hover-halo` so switching themes adapts the ring outline and interactive hover tint immediately while staying crisp over filled primary buttons.
  3. **Touch & Reduced-Motion Hygiene:** Gated mounting behind `useFinePointer()` (`(hover: hover) and (pointer: fine)`) and `!usePrefersReducedMotion()`, backed by `@media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)` CSS suppression, starting hidden (`opacity: 0`) until the first mouse `pointermove` and hiding cleanly on `mouseleave`, `blur`, or `touch` input.
- **Rationale:** Delivers subtle tactile pointer feedback matching the warm editorial / dark architectural palette with zero runtime dependencies, zero idle CPU drain, zero layout shift/overflow, and full WCAG 2.1 AA / reduced-motion compliance. See [[Design System]] and [[Components and Layout]].

## 2026-12-01: Challenge Showcase Upgrade — Restrained Animations, Live GitHub REST API Feed & Submission README

- **Decision:**
  1. **Restrained, WCAG-Safe Motion System (`src/components/Reveal.tsx`, `src/styles/global.css`, `Hero.tsx`, `Work.tsx`, `About.tsx`, `Experience.tsx`, `Education.tsx`, `Contact.tsx`):** Added staggered `HeroReveal` intro animations, `ScrollReveal` viewport card reveals (`once: true, amount: 0.08`), CSS `@keyframes tab-stage-enter` tab transitions on `.page-main > section` (preserving `main > section` structure), and tactile hover/press micro-interactions. Kept initial animation opacity high (`>= 0.9`) so every frame maintains `>= 4.5:1` WCAG 2.1 AA contrast and content never traps at `opacity: 0`, while disabling all motion under `prefers-reduced-motion: reduce`.
  2. **Dynamic GitHub Repositories Feed & CSP (`src/lib/github.ts`, `src/components/GitHubRepos.tsx`, `vercel.json`, `tests/github.test.ts`):** Added a cached (`10`-minute memory + `sessionStorage`) GitHub REST API integration (`https://api.github.com/users/RoronoaZoro1206/repos?sort=updated&per_page=12&type=owner`) below the 8 curated projects in `Work.tsx`, validating every repository URL through `safeWebUrl()` + `github.com` host verification, providing skeleton & rate-limit/offline fallback states, and permitting `https://api.github.com` in `vercel.json` `connect-src`.
  3. **Submission-Ready `README.md` & Preview Screenshots (`README.md`, `docs/screenshots/`):** Structured `README.md` around the Mata Technologies Inc. Web Development Intern Skills Showcase Challenge checklist (short description, required live Vercel URL `https://lawrence-ramirez-website-portfolio.vercel.app/`, categorized tech stack, key features, setup/verification commands, and light/dark desktop screenshots).
- **Rationale:** Achieves 100% coverage of both Must-Have and Bonus showcase requirements with defense-in-depth URL/CSP security, deterministic browser/unit test coverage, and zero visual or runtime bloat. See [[Architecture]] and [[Components and Layout]].

## 2026-12-03: Automatic GitHub Project Syncing, Education Google Maps Links & Zero-Delay 1:1 Cursor Tracking

- **Decision:**
  1. **Deduplicated Auto-Sync into `Work.tsx` (`src/lib/github.ts`, `src/components/Work.tsx`, `src/components/ProjectCard.tsx`):** Upgraded `GITHUB_REPOS_ENDPOINT` to `per_page=100` (`10`-minute memory + `sessionStorage` cache) and added `mapGitHubReposToProjects()`, which filters out forks, archived/disabled/private repos, and self-portfolio slugs/hosts, deduplicates against `projects` by both `owner/repo` and canonical repo slug (preventing duplicates of cross-owner curated entries like `BlackShark404/BananaVision`), and maps any newly published public GitHub repository into a first-class `Project` card (`syncedFromGitHub: true`, `GitHub Live Sync` badge, vector `<ProjectArtwork />` fallback, domain/pillar/search integration, and `.github-sync-bar` status/fallback).
  2. **Education Google Maps Links (`src/data/portfolio.ts`, `src/components/Education.tsx`, `src/styles/global.css`):** Added `mapUrl?: string` to `EducationItem` with verified HTTPS Google Maps URLs for **Cebu Technological University - Main Campus** (`M.J. Cuenco Ave, Cor R. Palma St, Cebu City`) and **Don Vicente Rama Memorial National High School** (`Macopa St, Basak San Nicolas, Cebu City`), rendered inside `<h2><a class="education-map-link">` and `a.education-location-link` via `safeWebUrl()` with `target="_blank" rel="noopener noreferrer"`.
  3. **Zero-Lag 1:1 Cursor Tracking (`src/lib/motion.ts`, `src/components/CursorFollower.tsx`):** Updated `BASE_LERP` from `0.22` to `1` and applied GPU-composited `translate3d(x, y, 0)` directly on `pointermove` (coalescing frame updates cleanly via `requestAnimationFrame`), keeping the native pointer centered inside the ring with zero sluggish tail while retaining smooth CSS transitions for opacity, hover scale/color, and press states.
- **Rationale:** Eliminates manual code edits when publishing new GitHub projects, lets recruiters/reviewers inspect school campus locations directly on Google Maps, and delivers crisp 1:1 pointer responsiveness. See [[Components and Layout]] and [[Design System]].

## 2026-12-03: Enriched GitHub Sync — Accurate Categories, README/Language Enrichment & Repository Spec Preview

- **Decision:**
  1. **Filtering (`src/lib/github.ts`):** Exclude the GitHub profile README repo (`name === owner`, e.g. `RoronoaZoro1206`), empty (`size: 0`), dotfile/config-only, and tiny language-less repos in addition to forks, archived, curated duplicates, and self-portfolio repos.
  2. **Categorization fix:** `DBMS` was mislabelled `Civic Tech & Public Services` because a generic placeholder description ("Public software repository…") was injected _before_ classification and matched `\bpublic\b`. `description` now stays `string | null`, `inferProjectCategory()` reads only real repo signals (name, description, languages, topics, root files, README), the Civic regex is limited to civic/government terms, and the neutral fallback is `Software Engineering`.
  3. **Enrichment:** For new repos only, fetch `/languages` + root `/contents`, and `/readme` only when `/contents` lists a README (no 404 console noise). Results cached 45 minutes (memory + `localStorage`). Description priority: repo description (≥22 chars) → README prose → synthesized summary from languages/root files. Stack tags order: primary languages (top + any ≥10% share) → README frameworks → root-file signals → topics → minor languages, capped at 6; never `GitHub Repository`.
  4. **`RepoSpecPreview` (`ProjectCard.tsx`, `global.css`):** 16:9 editorial panel replacing the generic wireframe on synced cards; theme-token based, auto-height below 520px to avoid clipping.
  5. **A11y fix:** Active category-tab count badge overlay changed from `rgba(255,255,255,0.2)` to `rgba(0,0,0,0.24)` so white text passes WCAG AA in both themes.
- **Rationale:** Synced repos now match curated-card quality without manual edits. See [[Components and Layout]] and [[Testing and Accessibility]].

## 2026-12-03: Summarized & Grouped "The toolkit" Inside `#skills` Preserving Two-Column Layout

- **Decision:**
  1. **Layout Strictly Preserved (`About.tsx`, `global.css`):** Kept the `#skills` two-column layout intact (`.about-copy` + `ENGINEERING_LEDGER` + `.about-signature` on the left; tall vertical `.skills-panel` box on the right with dark/light tokens, hairline dividers, and `01`–`04` numbered category rows), only rounding `.skill-tags li` pills and adding `.skill-tag-static` for non-project companion/platform chips (`React Native, Expo`, `Vercel`, `Figma`).
  2. **Empirical Summarization (`src/data/portfolio.ts`):** Consolidated `skillGroups` into 4 high-level categories (`Frontend`, `Backend & Databases`, `Mobile, AI & IoT`, `Tools & Practices`) with grouped pills excluding granular ORMs/drivers/dev utilities (`Radix UI`, `SQLAlchemy`, `Entity Framework Core`, `Npgsql`, `node-postgres (pg)`, `Helmet`, `Service Worker`, `HTML5 Canvas`, `Pydantic`, `Alembic`, `BCrypt.Net`, `PySerial`, `Leaflet.js`, `Recharts`, `Chart.js`, `PHPMailer`, `PhpSpreadsheet`, `EPPlus`, `Axe-Core`, `Pytest`, `Playwright`). Cross-checked `src/data/portfolio.ts`, `src/lib/github.ts`, and all sibling repos: confirmed `Firebase`, `React Native`, and `Expo` in `BananaVisionMobile` (`bananavision-mobile`) and `Figma` in `BananaVision` docs, while omitting `Go` (`0` Go projects built).
  3. **Grouped Pill Filtering (`src/lib/skills.ts`, `Work.tsx`, `pillars.ts`):** Extracted `matchesProjectQuery` and `canFilterProjectsBySkill` with word-boundary guards for short tokens (`<= 4` chars such as `Expo` vs `exports`, `Git` vs `digital`) so clicking multi-tool pills filters `#portfolio` cleanly without false substring matches or empty-filter dead ends.
- **Rationale:** Removes 40+ micro-tag clutter from "The toolkit" box without altering the editorial page architecture or listing unverified languages. See [[Components and Layout]] and [[Testing and Accessibility]].
