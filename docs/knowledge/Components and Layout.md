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
- Interactive action buttons: `Explore my work`, `A little about me`, and `GitHub profile`.
- Renders `HeroArtwork` featuring the authentic portrait of Lawrence Ramirez with an ambient animated halo, floating status pill (`Available for opportunities` with a pulsating green indicator), tech pill (`Full-Stack & Edge AI`), and stat card (`6+ Engineered Systems`).

### `Work.tsx` & `ProjectCard.tsx`
- Renders all 6 Lawrence Ramirez software repositories:
  1. `BananaVision — AI Ripeness & Defect Detection System` (Computer Vision & Edge Systems, YOLOv8, TimescaleDB, FastAPI, React 19)
  2. `Cebu City Government Portal Replica` (Civic Tech & Public Services, Accessibility, Responsive Design)
  3. `Biometric Fingerprint Attendance & Verification System` (Biometrics & Hardware Integration, C#, .NET, SQL Server)
  4. `SupremeShare — SSG Equipment Borrowing Tracker System` (Resource Management & Inventory, ASP.NET, C#)
  5. `NCIP Region VII — Indigenous Peoples Information & Scholarship Tracker` (Government Informatics & Database Systems, PHP, MySQL)
  6. `Light Editorial Developer Portfolio` (Frontend Architecture & Design Systems, React 19, TypeScript, Vite)
- Each card displays category, title with external link, description, technology tags, and source repository link.

### `About.tsx`
- Two-column responsive desktop layout (stacks on mobile).
- Left column: Detailed developer narrative, engineering philosophy, and personal signature avatar with location (`Cebu, Philippines`).
- Right column: Categorized skills groups (Languages, Frameworks & Libraries, Systems & Infrastructure) with interactive tag pills.

### `Contact.tsx`
- Direct contact avenues with email link (`lawrence.ramirez.dev@gmail.com`) and all repository links.
- Strictly validated with `emailHref` and `safeWebUrl`.

### `Footer.tsx`
- Personal copyright notice and an accessible "Back to top" link pointing to `#home`.

### Theme & Utilities (`src/lib/theme.ts`, `src/lib/links.ts`, `Icon.tsx`)
- `theme.ts`: Custom hook `useTheme()` providing automatic system color scheme detection, manual toggle, attribute sync (`data-theme`), and `localStorage` persistence.
- `links.ts`: URL and email sanitizer enforcing absolute HTTPS destinations and RFC-compliant mailto syntax.
- `Icon.tsx`: Multi-icon SVG utility supporting `sun`, `moon`, `github`, `code`, `asterisk`, `arrow-up`, `arrow-down`, and `arrow-up-right`.
