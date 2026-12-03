# Components and Layout

Structure, hierarchy, and responsibilities of presentation components in `src/components/`.

## 1. Component Hierarchy

```text
App (div#top.app-shell — Isolated Tab-Based Page Router via src/lib/router.ts)
├── ScrollProgress (2px top reading progress bar)
├── CursorFollower (Fine-pointer hollow circular cursor follower ring; hidden on touch & reduced motion)
├── Skip Link (a.skip-link -> #main)
├── Header (Persistent Wordmark, Mobile Menu Toggle, Tab links: Home, Portfolio, Experience, Skills, Education, Contacts, ThemeToggle)
├── main#main.page-main (Renders ONLY the active tab's section view, wrapped in ErrorBoundary keyed by the active tab)
│   ├── [activeTab === 'home']       Hero#home (Eyebrow 00, H1, Focus, Introduction, Metadata Strip, Actions, HeroPortrait)
│   ├── [activeTab === 'portfolio']  Work#portfolio (SectionHeading 01 H1, Domain/Pillar/Search Controls, 8 Case-Study Split Rows H2)
│   ├── [activeTab === 'experience'] Experience#experience (SectionHeading 02 H1, Student Early-Career Readiness Card H2 with CTAs when empty; Chronological Experience Ledger H2 when populated)
│   ├── [activeTab === 'skills']     About#skills (Eyebrow 03, H1, Engineering Profile, Architectural Domains Ledger H2, Signature, Specification Matrix H2/H3)
│   ├── [activeTab === 'education']  Education#education (SectionHeading 04 H1, Reverse-Chronological Academic Ledger H2: CTU Main Campus & DVRMNHS with Official Seals)
│   ├── [activeTab === 'contacts']   Contact#contacts (Eyebrow 05, H1, Lead Dispatch, Availability Specs, Direct Email Card, Repository Directory, Validated Contact Me Form H2)
│   └── BackToTop (Fixed bottom-right button; inside <main> so it belongs to a landmark when visible)
└── Footer (Identity, Role, Monospace Stack & Location Metadata)
```

## 2. Component Descriptions

### `Header.tsx` & `src/lib/router.ts`

- Renders a persistent, sticky structural top bar (`min-height: 68px`, `1px solid var(--color-border)`) with the brand wordmark (`Lawrence Ramirez.`, which navigates back to the `Home` tab) and desktop monospace role label (`FULL-STACK & AI SYSTEMS`).
- Houses the `<nav id="primary-navigation" aria-label="Main navigation">` landmark with all 6 tab items (`Home`, `Portfolio`, `Experience`, `Skills`, `Education`, `Contacts ↗`).
- Active tab state (`aria-current="page"` and `.is-active` bold text + blue bottom indicator bar) is bound strictly to `activeTab` (`TabId`) with no vertical scroll-spy coupling.
- Synchronized with browser History API (`pushState`, `popstate`, `hashchange`) via `src/lib/router.ts`, supporting direct loads via hash (`#education`), query (`?tab=education`), or path (`/education`), defaulting to `home` on `/`, and resetting window scroll to `(0, 0)` on every tab transition.

### `Hero.tsx` (`#home`, legacy anchor `#hero`)

- Grounded, asymmetric two-column editorial layout (`1.3fr 0.9fr` on desktop; single-column stack on tablet/mobile).
- Left column (`.hero-copy`): Monospace index eyebrow (`00 / SOFTWARE ENGINEERING PORTFOLIO`), solid high-contrast `<h1>` (`Code. Craft. Curiosity.`), developer focus (`BSIT Student & Aspiring Full-Stack / AI Systems Engineer`), narrative introduction (`62ch` measure), 3-column hairline metadata strip (`LOCATION`, `CORE ARCHITECTURE`, `STATUS`: `Open to internships & junior roles`), and direct primary/secondary CTAs (`Explore selected work` -> `#portfolio`, `Get in touch` -> `#contacts`, `GitHub`).
- Right column (`HeroPortrait`): Structural `<figure>` framing Lawrence Ramirez's responsive `<picture>` editorial studio portrait (`/lawrence-profile-460.webp`, `/lawrence-profile-920.webp`, `/lawrence-profile.png` — `1:1` head-and-shoulders studio portrait without eyeglasses, dressed in a tailored black tuxedo jacket with satin-trimmed peak lapels, fitted white dress shirt collar, and black silk bow tie against a `#141619` dark slate-charcoal backdrop, with `alt="Lawrence Ramirez — BSIT Student & Aspiring Full-Stack / AI Systems Engineer"`, `loading="eager"`, `fetchPriority="high"`) inside a monospace header bar (`FIG. 01 // ENGINEER PROFILE`, `CEBU, PH`) and a two-cell `<figcaption>` specification footer (`8 Engineered Systems`, `WCAG 2.1 AA · OWASP`).
- Bottom hairline ledger bar (`.hero-bottom`) summarizing the 8 engineered repositories with a direct `INDEX 01–08` anchor link to `#portfolio`.

### `Work.tsx` & `ProjectCard.tsx` (`#portfolio`, legacy anchor `#work`)

- Renders all 8 engineered software repositories in an **editorial case-study split-row ledger** (`.projects-ledger`):
  1. `BananaVision — Banana Classification & Spoilage Prediction System` (`01 / Computer Vision & Edge Systems`)
  2. `Cebu City Government Portal Replica` (`02 / Civic Tech & Public Services`)
  3. `Biometric Fingerprint Attendance & Verification System` (`03 / Biometrics & Hardware Integration`)
  4. `SupremeShare — SSG Equipment Borrowing Tracker System` (`04 / Resource Management & Inventory`)
  5. `NCIP Region VII — Indigenous Peoples Information & Scholarship Tracker` (`05 / Government Informatics & Database Systems`)
  6. `CebuCare Medical Center — Healthcare Portal & Appointment System` (`06 / Healthcare Portal & Frontend Architecture`)
  7. `PELEC2 Midterm — Personal Biography & Academic Portfolio` (`07 / Frontend Architecture & Web Standards`)
  8. `Monthsary — Encrypted Anniversary Keepsake, Lightbox & Procedural Bouquet` (`08 / Frontend Architecture & Interactive Media`)
- Features hairline-bordered filter controls (`.work-controls`):
  - **Domain Filter Bar** (`role="tablist"`): All Domains, Edge AI & Vision, Biometrics & Systems, Civic Tech & Public Sector, Frontend Architecture.
  - **4-Pillar Filter Bar** (`role="tablist"`): All Pillars, Languages, Frameworks & Libraries, Databases, Methodologies & Concepts.
  - **Keyword Search Input**: Instant client-side filtering across title, description, category, highlights, and technology tags.
- Each `ProjectCard` (`<article className="project-card project-row">`) uses an asymmetric 2-column split row (`minmax(280px, 0.92fr) 1.28fr` on desktop).
- Screenshots render through `<picture>`: a WebP at the PNG's full resolution (`imageWebp`, 31–169 KiB) with the original PNG (`image`, up to 1.5 MB) as fallback. The 16:9 box crops the wider screenshots with `object-fit: cover`, so full resolution keeps them sharp on tablets and high-density phones. The first card loads eagerly; the rest load lazily.
- Automatically merges newly published public `@RoronoaZoro1206` GitHub repositories into the Portfolio ledger via `mapGitHubReposToProjects()` (`src/lib/github.ts`, `per_page=100`, 10-minute `sessionStorage` + memory cache), deduplicating curated and cross-owner repositories (including `BlackShark404/BananaVision`), excluding forks, archived repos, and the self-portfolio repo, and rendering vector `<ProjectArtwork />` + a `GitHub Live Sync` badge alongside a compact `.github-sync-bar` status/fallback strip.
- Enriched synced cards (2026-12-03): `fetchSyncedGitHubProjects()` also excludes the profile README repo (`name === owner`) and empty/config-only repos, then fetches `/languages`, root `/contents`, and `/readme` (only when `/contents` lists a README) for new repos (45-minute cache). Each card gets an accurate category (`inferProjectCategory()`), a README or synthesized description, 2–3 Engineering Contributions, 4–6 stack tags, and a 16:9 `RepoSpecPreview` panel (`owner/repo` + branch, category + title, language share bar + legend, Updated / License-or-Codebase / Stars-or-Source footer; `.has-repo-spec` switches to auto height below 520px).

### `Experience.tsx` (`#experience`)

- Renders `<section id="experience" aria-labelledby="experience-heading">` (`02 / PROFESSIONAL EXPERIENCE`).
- When `experiences` in `src/data/portfolio.ts` is empty (`[]`), renders an intentional editorial student / early-career readiness card (`.experience-empty-card`, `EXP-00 / EARLY-CAREER STATUS`) with `<h2>Formal Work Experience: Not Yet Available — Currently a Student</h2>`, BSIT affiliation at Cebu Technological University – Main Campus (`2023 – 2027`), 3 readiness specification cells (`CURRENT ACADEMIC STANDING`, `OPEN OPPORTUNITIES`, `VERIFIED PROOF OF CAPABILITY`), and internal tab navigation CTAs (`onNavigate`) to `#portfolio`, `#education`, and `#contacts`.
- Keeps the `<ol className="experience-ledger">` rendering path intact so adding future internship or industry `ExperienceItem` records in `src/data/portfolio.ts` populates the chronological ledger without component changes.

### `About.tsx` (`#skills`, legacy anchor `#about`)

- Two-column editorial layout (`1.15fr 0.95fr` on desktop) under `03 / SKILLS & ARCHITECTURE`:
  - **Left Column (`.about-copy`)**: Heading (`Disciplined engineering. Built for real-world reliability.`), biographical narrative, a structured 4-row **Stack & Methodologies // Architectural Disciplines Ledger** (`.engineering-ledger`), and a signature block with avatar, Cebu, Philippines location, and `BSIT Student & Aspiring Full-Stack Engineer` framing.
  - **Right Column (`.skills-panel`)**: Structured **The toolkit** specification matrix organizing summarized `skillGroups` (`01 Frontend`, `02 Backend & Databases`, `03 Mobile, AI & IoT`, `04 Tools & Practices`) verified across curated repositories and companion apps into numbered hairline rows (`01`–`04`) with grouped pill tags (`rounded-pill` `.skill-tags`) powered by `matchesProjectQuery` / `canFilterProjectsBySkill` (`src/lib/skills.ts`) so clickable pills filter matching projects in `#portfolio`.

### `Education.tsx` (`#education`)

- Renders `<section id="education" aria-labelledby="education-heading">` (`04 / EDUCATION & CERTIFICATIONS`).
- Displays `education` from `src/data/portfolio.ts` in a reverse-chronological full-width `.education-grid` stack, with both school titles (`<h2><a class="education-map-link">`) and campus location labels (`a.education-location-link`) validated through `safeWebUrl(item.mapUrl)` to open Google Maps in a new tab (`target="_blank" rel="noopener noreferrer"`):
  1. **Cebu Technological University - Main Campus (`2023 – 2027`)**: `Bachelor of Science in Information Technology (BSIT)` under the `College of Computer, Information and Communications Technology`, `CHED TDP-TES Scholar` and `1.48 Current GWA` badges, official 1:1 transparent university seal (`/ctu-logo.webp`, `/ctu-logo.png`, `alt="Cebu Technological University Official Seal"`, `width={72}`, `height={72}`, `loading="lazy"`), structured `PROGRAM & COLLEGE`, `SCHOLARSHIP DISTINCTION`, and `ACADEMIC STANDING & GWA` specification cells, and highlights noting that all production software systems and AI builds showcased in the portfolio were architected, developed, and shipped here.
  2. **Don Vicente Rama Memorial National High School (`2017 – 2023`)**: STEM (Senior High School) & SPFL — Special Program in Foreign Language: Spanish Language (`2017 – 2020` Junior High School) academic record, `With High Honors`, `SHS: 97.3% General Average`, and `JHS: 96.5% General Average` badges, official 1:1 school seal (`/dvrmnhs-logo.webp`, `/dvrmnhs-logo.png`, `alt="Don Vicente Rama Memorial National High School Official Seal"`), structured `TRACK / STRAND (SHS)`, `SPECIAL PROGRAM (JHS · 2017 – 2020)`, and `DISTINCTION & AVERAGE` specification cells, and key academic achievements.
- Renders a dedicated **Certifications & Professional Credentials** subsection (`.certifications-subsection`, `04.1 / VERIFIED TECHNICAL CERTIFICATIONS`) displaying `certifications` from `src/data/portfolio.ts`:
  - **Cisco Networking Academy — Introduction to Cybersecurity (`05 May 2026`, `Cert ID: fda401a8-5c7c-4dc7-adc1-81a9ca5eea90`, signed by `Lynn Bloomer, Director`)** in a 2-column split card (`.certification-card`) with an interactive `<picture>` preview (`/certificates/cisco-introduction-to-cybersecurity.webp` and `.png`), a `Copy ID` button, and an accessible full-resolution certificate inspection modal (`role="dialog"`, `aria-modal="true"`). Opening it moves focus to its Close button; Tab and Shift+Tab cycle between Close and the scrollable certificate body (`tabIndex={0}`, `role="region"`, accent focus ring), so keyboard users can scroll a clipped certificate at 200% zoom; closing it (Escape, backdrop or Close) returns focus to the Inspect button.

### `Contact.tsx` (`#contacts`, legacy anchor `#contact`)

- Two-column asymmetric dispatch layout (`.contact-grid`) under `05 / CONTACTS & DISPATCH`:
  - **Left Column (`.contact-lead`)**: Heading (`Start a conversation.`), contact narrative, 3-row hairline specification list (`AVAILABILITY`: `Open to OJT / internships, junior roles & collaborations`, `LOCATION`: `Cebu, Philippines (UTC+8)`, `FOCUS`: `Full-Stack Web, Edge AI & Hardware-Integrated Systems`), direct electronic mail card (`lawrenceramirez626@gmail.com` with `mailto:` link and `Copy email` button), and a 2-column hairline directory of verified external profiles and repositories (`profile.socialLinks`).
  - **Right Column (`.contact-details`)**: Interactive, accessible **Contact Me** form (`.contact-form-card`) with labeled inputs (`Full Name`, `Email Address`, optional `Subject`, `Message` with live character counter), client-side validation and header-injection protection (`src/lib/contact.ts`), `aria-invalid` and `aria-describedby` error binding, duplicate-submission prevention, and configurable JSON `POST` transport (`VITE_CONTACT_ENDPOINT`) with injection-safe `mailto:` fallback.

### `Footer.tsx` & `BackToTop.tsx` & `ScrollProgress.tsx`

- `Footer.tsx`: Structural footer displaying developer name, student/early-career engineering focus (`BSIT Student & Aspiring Full-Stack / AI Systems Engineer`), and monospace build metadata (`REACT 19 · TYPESCRIPT · CEBU, PHILIPPINES`).
- `BackToTop.tsx`: Clean structural button fixed at bottom-right (`40x40px`, `1px solid var(--color-border)`) appearing after `240px` scroll, smoothly returning to the top of the current tab page (`href` follows `activeTab`; it never rewrites the tab URL). Rendered as the last child of `<main>`, which is why the last-section border rule uses `.page-main > .section:last-of-type`.
- `ScrollProgress.tsx`: Subtle `2px` solid `--color-accent` reading progress bar at the top of the viewport, disabled under `prefers-reduced-motion`. Updated once per animation frame from the scroll position with a short CSS transition (no animation library).
- `CursorFollower.tsx`: Theme-adaptive `32px` (`1.5px` stroke) hollow circular ring tracking the native browser cursor 1:1 with zero trailing lag via GPU-composited `translate3d(...)` (`stepCursorPosition` in `src/lib/motion.ts` with `BASE_LERP = 1`) without React re-renders or hiding the native cursor. Gated behind `(hover: hover) and (pointer: fine)` and disabled under `prefers-reduced-motion: reduce`.
- `ErrorBoundary.tsx`: Wraps the active tab page. If a page throws while rendering, it shows a styled `ERR / PAGE UNAVAILABLE` fallback with a Reload button while the header, navigation and footer stay usable; switching tabs (`resetKey`) clears the error.

### Theme & Utilities (`src/lib/theme.ts`, `src/lib/links.ts`, `src/lib/contact.ts`, `src/lib/pillars.ts`, `Icon.tsx`)

- `theme.ts`: Custom hook `useTheme()` managing system preference detection, manual toggle, `data-theme` attribute synchronization, `meta[name="theme-color"]` updates (`#f8f7f4` light / `#09090b` dark), and `localStorage` persistence.
- `links.ts`: Strict URL and email sanitizer enforcing absolute HTTPS destinations and RFC-compliant `mailto:` syntax.
- `contact.ts`: Validation, CRLF/control-character sanitization, endpoint resolution (`VITE_CONTACT_ENDPOINT`), and `mailto:` fallback dispatch for the Contact Me form.
- `pillars.ts`: Maps technology tags into the 4 core engineering pillars (`language`, `framework`, `database`, `concept`).
- `router.ts`: Resolves the active tab from hash, query or path; `resolveTabForHistoryEntry()` and `readHistoryTab()` restore the tab recorded on each history entry (`{ tab }`, stamped by `App.tsx` on landing and on fresh fragment navigations) so Back/Forward to an entry such as `/#main` shows the right tab; `getTabDocumentTitle()` gives each tab its own document title (`Portfolio — Lawrence Ramirez`, …); `isInPageAnchorHash()` keeps in-page anchors such as `#main` from changing tabs.
- `motion.ts`: `usePrefersReducedMotion()` reads `prefers-reduced-motion` via `useSyncExternalStore`, replacing the `motion` library in the live components.
