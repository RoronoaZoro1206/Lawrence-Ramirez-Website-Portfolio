# Components and Layout

Structure, hierarchy, and responsibilities of presentation components in `src/components/`.

## 1. Component Hierarchy
```text
App
├── ScrollProgress (2px top reading progress bar)
├── Skip Link (a.skip-link -> #main)
├── Header (Wordmark, Mobile Menu Toggle, Nav links: Work, About, Let’s talk, ThemeToggle)
├── main#main (Skip-target landmark)
│   ├── Hero#hero (Eyebrow, H1, Focus, Introduction, Metadata Strip, Actions, HeroPortrait)
│   ├── Work#work (SectionHeading, Domain/Pillar/Search Controls, 5 Case-Study Split Rows)
│   ├── About#about (Engineering Profile, Architectural Domains Ledger, Signature, Specification Matrix)
│   └── Contact#contact (Lead Dispatch, Availability Specs, Direct Email Card, Repository Directory)
├── Footer (Identity, Role, Monospace Stack & Location Metadata)
└── BackToTop (Fixed bottom-right structural anchor button)
```

## 2. Component Descriptions

### `Header.tsx`
- Renders a clean, sticky structural top bar (`min-height: 68px`, `1px solid var(--color-border)`) with the brand wordmark (`Lawrence Ramirez.`) and desktop monospace role label (`FULL-STACK & AI SYSTEMS`).
- Houses the single `<nav id="primary-navigation" aria-label="Main navigation">` landmark (`Work`, `About`, `Let’s talk`), an accessible mobile menu drawer toggle (`.mobile-menu-toggle` with `aria-expanded`, `aria-controls="primary-navigation"`, and `Escape` key dismissal on viewports `<= 640px`), and the theme toggle button (`.theme-toggle`).

### `Hero.tsx`
- Grounded, asymmetric two-column editorial layout (`1.3fr 0.9fr` on desktop; single-column stack on tablet/mobile).
- Left column (`.hero-copy`): Monospace index eyebrow (`00 / SOFTWARE ENGINEERING PORTFOLIO`), solid high-contrast `<h1>` (`Code. Craft. Curiosity.`), developer focus, narrative introduction (`62ch` measure), 3-column hairline metadata strip (`LOCATION`, `CORE ARCHITECTURE`, `STATUS`), and direct primary/secondary CTAs (`Explore selected work`, `Get in touch`, `GitHub`).
- Right column (`HeroPortrait`): Structural `<figure>` framing Lawrence Ramirez's responsive `<picture>` editorial studio portrait (`/lawrence-profile-460.webp`, `/lawrence-profile-920.webp`, `/lawrence-profile.png` — `1:1` head-and-shoulders studio portrait calibrated to his true oval face geometry, dressed in a formal tailored black tuxedo jacket with satin peak lapels, crisp white formal dress shirt, and black bow tie against a `#141619` dark slate-charcoal backdrop, with `alt="Lawrence Ramirez — Full-Stack Software Engineer & AI Systems Developer"`, `loading="eager"`, `fetchPriority="high"`) inside a monospace header bar (`FIG. 01 // ENGINEER PROFILE`, `CEBU, PH`) and a two-cell `<figcaption>` specification footer (`5 Production Builds`, `WCAG 2.1 AA · OWASP`).
- Bottom hairline ledger bar (`.hero-bottom`) summarizing the 5 engineered repositories with a direct `INDEX 01–05` anchor link to `#work`.

### `Work.tsx` & `ProjectCard.tsx`
- Renders all 5 production software repositories in an **editorial case-study split-row ledger** (`.projects-ledger`):
  1. `BananaVision — Banana Classification & Spoilage Prediction System` (`01 / Computer Vision & Edge Systems`)
  2. `Cebu City Government Portal Replica` (`02 / Civic Tech & Public Services`)
  3. `Biometric Fingerprint Attendance & Verification System` (`03 / Biometrics & Hardware Integration`)
  4. `SupremeShare — SSG Equipment Borrowing Tracker System` (`04 / Resource Management & Inventory`)
  5. `NCIP Region VII — Indigenous Peoples Information & Scholarship Tracker` (`05 / Government Informatics & Database Systems`)
- Features hairline-bordered filter controls (`.work-controls`):
  - **Domain Filter Bar** (`role="tablist"`): All Domains, Edge AI & Vision, Biometrics & Systems, Civic Tech & Public Sector, Frontend Architecture.
  - **4-Pillar Filter Bar** (`role="tablist"`): All Pillars, Languages, Frameworks & Libraries, Databases, Methodologies & Concepts.
  - **Keyword Search Input**: Instant client-side filtering across title, description, category, highlights, and technology tags.
- Each `ProjectCard` (`<article className="project-card project-row">`) uses an asymmetric 2-column split row (`minmax(280px, 0.92fr) 1.28fr` on desktop):
  - **Visual Column (`.project-visual-col`)**: Monospace index (`01`–`05`) + category header above a crisp `16:9` bordered preview image container (`.project-media`).
  - **Content Column (`.project-info`)**: Linked project title with directional arrow nudge, problem & architecture narrative (`65ch`), hairline-separated `Engineering Contributions` list with em-dash markers, scannable uniform monospace `Stack & Methodologies` tags, and unambiguous `Source repository` + `Copy URL` actions.

### `About.tsx`
- Two-column editorial layout (`1.15fr 0.95fr` on desktop):
  - **Left Column (`.about-copy`)**: Eyebrow (`02 / ENGINEERING PROFILE & ARCHITECTURE`), heading (`Disciplined engineering. Built for real-world reliability.`), biographical narrative, a structured 4-row **Stack & Methodologies // Architectural Disciplines Ledger** (`.engineering-ledger` covering `01 · EDGE AI & TELEMETRY`, `02 · ENTERPRISE & BIOMETRICS`, `03 · CIVIC, GIS & RELATIONAL`, and `04 · FRONTEND & SECURITY`), and a clean signature block with avatar and Cebu, Philippines location.
  - **Right Column (`.skills-panel`)**: Structured **The toolkit** specification matrix organizing `skillGroups` (`Programming Languages`, `Frameworks & Web Libraries`, `AI, Vision, Hardware & Tooling`, `Databases & Storage Engines`, `Methodologies & Architecture`) into numbered hairline rows (`01`–`05`) with item counts and interactive monospace tags that filter `#work` on click.

### `Contact.tsx`
- Two-column asymmetric dispatch layout (`.contact-grid`):
  - **Left Column (`.contact-lead`)**: Eyebrow (`03 / CONTACT & DISPATCH`), heading (`Start a conversation.`), contact narrative, and a 3-row hairline specification list (`AVAILABILITY`, `LOCATION`, `FOCUS`).
  - **Right Column (`.contact-details`)**: Direct electronic mail card (`lawrenceramirez626@gmail.com` with `mailto:` link and `Copy email` button) and a 2-column hairline directory of verified external profiles and repositories (`profile.socialLinks`), all sanitized via `emailHref()` and `safeWebUrl()`.

### `Footer.tsx` & `BackToTop.tsx` & `ScrollProgress.tsx`
- `Footer.tsx`: Structural footer displaying developer name, role, and monospace build metadata (`REACT 19 · TYPESCRIPT · CEBU, PHILIPPINES`).
- `BackToTop.tsx`: Clean structural button fixed at bottom-right (`40x40px`, `1px solid var(--color-border)`) appearing after `240px` scroll, smoothly returning to `#home`.
- `ScrollProgress.tsx`: Subtle `2px` solid `--color-accent` reading progress bar at the top of the viewport, disabled under `prefers-reduced-motion`.

### Theme & Utilities (`src/lib/theme.ts`, `src/lib/links.ts`, `src/lib/pillars.ts`, `Icon.tsx`)
- `theme.ts`: Custom hook `useTheme()` managing system preference detection, manual toggle, `data-theme` attribute synchronization, `meta[name="theme-color"]` updates (`#f8f7f4` light / `#09090b` dark), and `localStorage` persistence.
- `links.ts`: Strict URL and email sanitizer enforcing absolute HTTPS destinations and RFC-compliant `mailto:` syntax.
- `pillars.ts`: Maps technology tags into the 4 core engineering pillars (`language`, `framework`, `database`, `concept`).
