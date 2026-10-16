# Components and Layout

Structure, hierarchy, and responsibilities of presentation components in `src/components/`.

## 1. Component Hierarchy
```text
App
├── Header (Wordmark, Nav links)
└── main#main (Skip-target landmark)
    ├── Hero (Introduction, Headline, CTA link, HeroGraphic)
    ├── Work#work (SectionHeading, ProjectCard list)
    ├── About#about (SectionHeading, Bio narrative, Skills grid)
    └── Contact#contact (SectionHeading, Call to action, Social/Email links)
└── Footer (Wordmark, Back to top link, Copyright metadata)
```

## 2. Component Descriptions

### `Header.tsx`
- Renders the brand wordmark (`profile.name`) and the primary landmark navigation `<nav aria-label="Main">`.
- Responsive navigation collapses gracefully without fragile JavaScript hamburger toggles for a 3-link list.
- Contains section anchors to `#work`, `#about`, and `#contact`.

### `Hero.tsx`
- Displays the editorial title `Code. Craft. Curiosity.` with the developer's focus area and personal narrative.
- Primary call-to-action anchor leading directly to the `#work` section.
- Renders `HeroGraphic`, an abstract layered SVG/CSS graphic in the cobalt blue theme.

### `Work.tsx` & `ProjectCard.tsx`
- Grid display of selected projects from `src/data/portfolio.ts`.
- Asymmetric card sizing: Featured primary project card spanning full width or 2 columns, followed by two secondary cards.
- Each `ProjectCard` renders:
  - Visible `Placeholder project` badge when `project.placeholder === true`.
  - Abstract geometric artwork (`interface`, `structure`, `systems`).
  - Project title, category badge, and technology tags.
  - Action buttons: "Visit project" (external HTTPS URL) and "Source code" (GitHub repo URL). If URLs are missing or invalid, links are omitted to prevent dead-click UX.

### `About.tsx`
- Two-column responsive desktop layout (stacks on mobile).
- Left column: Detailed developer background narrative and technical approach.
- Right column: Categorized skills groups (Languages, Frameworks, Tools) with clean monospace pills.

### `Contact.tsx`
- Warm invitation heading encouraging collaboration and technical dialogue.
- Safe email link formatted via `safeEmailHref(profile.email)`.
- Social links list validated with `safeExternalHref(link.url)`.

### `Footer.tsx`
- Contains personal sign-off, copyright year, and an accessible "Back to top" anchor linking to `#home`.

### Reusable Utilities (`SectionHeading.tsx`, `Icon.tsx`)
- `SectionHeading`: Standardized section numbering (e.g., `01`, `02`, `03`), section label, and main heading.
- `Icon`: Inline SVG icons for external link arrow (`external`) and code repository mark (`github`).
