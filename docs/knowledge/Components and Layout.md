# Components and Layout

Structure, hierarchy, and responsibilities of presentation components in `src/components/`.

## 1. Component Hierarchy
```text
App
├── Header (Wordmark, Nav links: Work, About, Let's talk, ThemeToggle)
└── main#main (Skip-target landmark)
    ├── Hero (Introduction, Headline, Actions, HeroArtwork with Portrait Card)
    ├── Work#work (SectionHeading, 6 ProjectCards)
    ├── About#about (SectionHeading, Bio narrative, Avatar badge, Toolkit grid)
    └── Contact#contact (SectionHeading, Call to action, Direct email, Social links)
└── Footer (Wordmark, Back to top link, Copyright metadata)
```

## 2. Component Descriptions

### `Header.tsx`
- Renders the brand wordmark (`profile.name`) with code icon and primary navigation (`Work`, `About`, `Let’s talk`).
- Houses `.header-nav-group` containing the `<nav aria-label="Main navigation">` and the accessible theme toggle `<button className="theme-toggle">` displaying Sun/Moon icons based on the active theme.

### `Hero.tsx`
- Displays the editorial headline `Code. Craft. Curiosity.`, developer focus (`Full-Stack Software Engineer & AI Systems Developer`), and narrative introduction.
- Interactive action buttons: `Explore my work`, `A little about me`, and `GitHub profile` with spring hover and tap micro-interactions via `motion/react`.
- Staggered container animations with `useReducedMotion()` check ensuring zero disorienting motion for users requesting reduced motion.
- Renders `HeroArtwork` featuring the authentic portrait of Lawrence Ramirez with an ambient animated halo, floating status pill (`Available for opportunities` with a pulsating green indicator), tech pill (`Full-Stack & Edge AI` with Lucide `Code2` icon), and stat card (`6+ Engineered Systems`).

### `Work.tsx` & `ProjectCard.tsx`
- Renders all 6 Lawrence Ramirez software repositories with responsive `whileInView` scroll entrance reveals (`viewport={{ once: false, amount: 0.12 }}`) and lift transitions that smoothly re-trigger when scrolling down or scrolling up repeatedly:
  1. `BananaVision — Banana Classification & Spoilage Prediction System` (Edge AI & Computer Vision: Python, TypeScript, FastAPI, React 19, YOLO26, Scikit-Learn, PostgreSQL, TimescaleDB, Computer Vision, IoT & Hardware Telemetry) — mapped to Lucide `Eye` icon.
  2. `Cebu City Government Portal Replica` (Civic Tech & Public Services: PHP, JavaScript, PHPMailer, PostgreSQL, SQLite, Civic Tech, Role-Based Access Control (RBAC), Web Accessibility (WCAG 2.1 AA), OWASP Security Hardening) — mapped to Lucide `Landmark` icon.
  3. `Biometric Fingerprint Attendance & Verification System` (Biometrics & Hardware Integration: C#, TypeScript, ASP.NET Core, Entity Framework Core, ZKTeco SDK, SignalR, PostgreSQL, Biometric Identification, Hardware Integration, Role-Based Access Control (RBAC)) — mapped to Lucide `Fingerprint` icon.
  4. `SupremeShare — SSG Equipment Borrowing Tracker System` (Resource Management & Inventory: C#, JavaScript, ASP.NET Core, Entity Framework Core, SignalR, EPPlus, PostgreSQL, Inventory Tracking, Role-Based Access Control (RBAC)) — mapped to Lucide `Briefcase` icon.
  5. `NCIP Region VII — Indigenous Peoples Information & Scholarship Tracker` (Government Informatics & Database Systems: PHP, JavaScript, Chart.js, PHPMailer, PhpSpreadsheet, PostgreSQL, Government Informatics, Data Visualization) — mapped to Lucide `Database` icon.
  6. `Light Editorial Developer Portfolio` (Frontend Architecture & Design Systems: TypeScript, React 19, Vite, Playwright, Axe-Core, SQLite, Design Systems, Web Accessibility (WCAG 2.1 AA), Tri-Tool AI Knowledge System) — mapped to Lucide `Code2` icon.
- Features dual-tier filtering:
  - **Domain Filter Bar**: All Domains, Edge AI & Vision, Biometrics & Systems, Civic Tech & Public Sector, Frontend Architecture.
  - **4-Pillar Filter Bar**: All Pillars, Languages (`terminal`), Frameworks & Libraries (`layers`), Databases (`database`), Methodologies & Concepts (`sparkles`).
- Each project card renders a dedicated `Stack & Methodologies` section where every technology tag displays a dedicated pillar icon (`terminal`, `layers`, `database`, `sparkles`) and harmonious color badge tint (`tag-pillar-language`, `tag-pillar-framework`, `tag-pillar-database`, `tag-pillar-concept`), fully compliant with WCAG 2.1 AA contrast in both light and dark modes.

### `About.tsx`
- Two-column responsive desktop layout (stacks on mobile) with scroll-based fade-in reveals.
- Left column: Detailed developer narrative, engineering philosophy, and personal signature avatar with location (`Cebu, Philippines` with Lucide `MapPin` icon).
- Right column: Strictly categorized 4-pillar skills groups (Programming Languages, Frameworks & Libraries, Databases, Methodologies & Concepts) with dedicated Lucide category icons (`Terminal`, `Layers`, `Database`, `Sparkles`).
- Interactive toolkit tags: Clicking any skill tag automatically filters the projects in `Work.tsx` and smoothly scrolls to `#work`.
- Continuous learning footnote highlighted with a Lucide `CheckCircle2` icon.

### `Contact.tsx`
- Direct contact avenues with email link (`lawrenceramirez626@gmail.com`), interactive "Copy Email" button with clipboard write and `execCommand` fallback, and all repository links.
- Social links enriched with contextual icons: GitHub (`github` SVG mark), BananaVision (`Eye`), Cebu City (`Landmark`), Fingerprint Scanner (`Fingerprint`), SSG Tracker (`Briefcase`), NCIP Tracker (`Database`).
- Strictly validated with `emailHref` and `safeWebUrl`.

### `Footer.tsx`
- Personal branding and editorial tagline ("Designed & Engineered with React 19 • Cebu, Philippines"), cleanly separated from navigation.

### `BackToTop.tsx` & `ScrollProgress.tsx`
- `BackToTop.tsx`: Dedicated floating button on the bottom-right (`position: fixed; bottom: 28px; right: 28px;`) featuring a dynamic SVG circular scroll progress ring (0–100%), smooth scrolling to `#home`, accessible `aria-label="Back to top"`, and keyboard `:focus-visible` accessibility.
- `ScrollProgress.tsx`: Subtle 2.5px reading progress indicator anchored at the top of the viewport driven by `motion/react` spring physics, disabled under `prefers-reduced-motion`.

### Animation & Creative Dynamics (`FloatingParticles.tsx`, `TechMarquee.tsx`, `FloatingGeometry.tsx`, `PrinciplesGrid`, `Magnetic.tsx`, `StorylineRail.tsx`)
- `FloatingParticles.tsx`: Ambient code symbol particles (`</>`, `{ }`, `=>`, `0x`, `::`, `&&`, `/**/`) drifting upward through the Hero background. Built with SVG primitives for WCAG decorative exemption and completely disabled under `prefers-reduced-motion`.
- `TechMarquee.tsx`: Continuous sliding ribbon between Hero and Work sections displaying active technical capabilities with domain tags (`AI/ML`, `Telemetry`, `Security`, `Hardware`, `Backend`, `Frontend`, `Embedded`, `Standards`). Pauses smoothly on hover and falls back to a clean static grid under reduced motion.
- `FloatingGeometry.tsx`: Engineering-themed geometric shapes (hexagons, brackets, circuit traces, diamonds, dashed rings) drifting across the About section background with subtle rotational physics.
- `PrinciplesGrid` (`About.tsx`): Staggered cascade reveal of engineering tenets ("Resilient Architecture", "Security-First Mindset", "Accessible & Performant") with dynamic mouse-tracking spotlight lighting.
- `Magnetic.tsx`: Physics simulation component leveraging spring dynamics (`stiffness: 350, damping: 18, mass: 0.6`) that magnetically draws interactive controls towards the cursor and snaps back elastically on leave. Applied to Hero CTA button and Contact copy button.
- `StorylineRail.tsx`: Fixed narrative HUD rail on desktop viewports tracking the visitor's journey across 5 engineering story chapters (`01 Inception`, `02 Disciplines`, `03 Systems`, `04 Craft`, `05 Dispatch`) with live active beacon highlights and smooth scroll navigation.
- **3D Spatial Perspective & Specular Glare**: True 3D multi-plane depth layering on `ProjectCard.tsx` artworks (`translateZ(12px-42px)` across mock windows, code badges, stacked sheets, and orbital telemetry nodes) paired with dynamic specular glare tracking the visitor's cursor angle.
- **`layoutId` Fluid Spring Filter Indicators**: Category and pillar filter bars in `Work.tsx` use shared Framer Motion `layoutId` pills (`categoryActiveIndicator`, `pillarActiveIndicator`) to slide physical spring indicators across selected tabs without CSS repaint jumps.
- **Hero 3D Magnetic Tilt & Counter**: Hardware-accelerated 3D mouse tilt on `.hero-portrait-card` with coordinate tracking and spring easing; smooth numeric ramp animation (`AnimatedCounter`) counting from 0 to 6 on the pedestal stat badge.
- **Alternating Project Slide-In**: Even and odd project cards in `ProjectCard.tsx` slide in smoothly from alternating horizontal offsets (-18px / +18px) with cubic-bezier easing.
- **Hero Accent Word Shimmer**: Gradient shimmer sweep on the "Curiosity" heading word with gentle 360-degree rotation of the asterisk icon.
- **Contact Pulse & Shimmer**: Radial pulse on engagement status and specular shine sweep across the contact email pill.

### Theme & Utilities (`src/lib/theme.ts`, `src/lib/links.ts`, `Icon.tsx`)
- `theme.ts`: Custom hook `useTheme()` providing automatic system color scheme detection, manual toggle, attribute sync (`data-theme`), and `localStorage` persistence.
- `links.ts`: URL and email sanitizer enforcing absolute HTTPS destinations and RFC-compliant mailto syntax.
- `Icon.tsx`: Modern icon registry integrating industry-standard `lucide-react` icons (`Code2`, `ArrowUpRight`, `ArrowDown`, `ArrowUp`, `Sparkles`, `SunMedium`, `Moon`, `Terminal`, `Layers`, `Database`, `Cpu`, `ExternalLink`, `MapPin`, `CheckCircle2`, `Check`, `Copy`, `FolderGit2`, `Eye`, `Landmark`, `Fingerprint`, `Briefcase`) and dedicated SVG vector mark for GitHub. All icons feature uniform 24x24 viewBoxes, accessible `aria-hidden="true"`, and crisp 1.75 stroke weights.

