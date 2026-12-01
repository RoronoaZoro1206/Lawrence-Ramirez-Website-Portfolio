# Design System

Aesthetic principles, dual-mode design tokens (Light and Dark mode), theme management, three-tier typography, responsive breakpoints, and accessibility standards.

## 1. Aesthetic Direction: High-Craft Editorial & Architectural Dark Mode

The portfolio uses an intentional, human-crafted editorial design system built on crisp `1px` structural hairlines, disciplined typographic hierarchy, and restrained tonal surfaces without neon gradients, glowing drop shadows, or floating glassmorphic clutter:
- **Light Mode:** Warm editorial paper canvas (`#f8f7f4`), crisp white elevated surfaces (`#ffffff`), subtle secondary surfaces (`#f2f0ec`), deep architectural ink (`#111113`), muted secondary copy (`#52525b`), and a single disciplined royal cobalt accent (`#1d4ed8`).
- **Dark Mode:** Deep architectural carbon canvas (`#09090b`), elevated dark surfaces (`#111114`), interactive hover surfaces (`#18181c`), crisp foreground text (`#f4f4f5`), muted secondary text (`#a1a1aa`), and high-contrast cobalt accents (`#60a5fa` for text/indicators; `#2563eb` for filled primary controls).
- **Interactive Theme Switching:** Accessible light/dark toggle button in the structural header with persistence in `localStorage` and automatic synchronization with system preferences (`prefers-color-scheme`).

## 2. Design Tokens (`src/styles/tokens.css`)

| Variable | Light Mode | Dark Mode (`[data-theme='dark']`) | Semantic Usage |
|---|---|---|---|
| `--color-bg` | `#f8f7f4` | `#09090b` | Primary canvas background |
| `--color-surface` | `#ffffff` | `#111114` | Cards, panels, elevated surfaces |
| `--color-surface-subtle` | `#f2f0ec` | `#141418` | Secondary framing & specification rows |
| `--color-surface-hover` | `#eae7e0` | `#18181c` | Interactive hover surface |
| `--color-surface-glass` | `rgba(248, 247, 244, 0.92)` | `rgba(9, 9, 11, 0.9)` | Sticky structural header bar |
| `--color-text` | `#111113` | `#f4f4f5` | Primary headings and body copy |
| `--color-muted` | `#52525b` | `#a1a1aa` | Subheadings, metadata, descriptions (WCAG AAA) |
| `--color-accent` | `#1d4ed8` | `#60a5fa` | Accent text links, active indicators, focus rings |
| `--color-accent-solid` | `#1d4ed8` | `#2563eb` | Solid primary CTA buttons & active filter tabs |
| `--color-accent-wash` | `rgba(29, 78, 216, 0.07)` | `rgba(96, 165, 250, 0.1)` | Subtle active state tint |
| `--color-border` | `rgba(0, 0, 0, 0.09)` | `rgba(255, 255, 255, 0.08)` | Crisp `1px` structural hairlines and dividers |
| `--color-border-strong` | `rgba(0, 0, 0, 0.18)` | `rgba(255, 255, 255, 0.18)` | Interactive hover borders |
| `--color-badge-bg` | `#f2f0ec` | `#18181c` | Monospace technical stack tag background |
| `--color-badge-text` | `#27272a` | `#e4e4e7` | Monospace technical stack tag text |
| `--cursor-ring-color` | `rgba(17, 17, 19, 0.78)` | `rgba(244, 244, 245, 0.78)` | Hollow circular pointer follower outline |
| `--cursor-ring-hover-color` | `var(--color-accent)` | `var(--color-accent)` | Interactive hover/press ring outline |
| `--cursor-ring-hover-bg` | `var(--color-accent-wash)` | `var(--color-accent-wash)` | Subtle interactive hover ring fill |

## 3. Three-Tier Typography Hierarchy

- **Display / Headings (`--font-display`):** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif` with OpenType features (`'cv02', 'cv03', 'cv04', 'cv11'`), tight tracking (`-0.025em` to `-0.035em`), crisp line-height (`1.06` to `1.22`), and solid foreground tokens (no gradient text clipping).
- **Body Copy (`--font-body`):** Neutral system sans-serif at `1rem` (`16px`) to `1.03125rem` (`16.5px`), relaxed `1.65` line height, constrained to `60ch–65ch` for optimal reading measure.
- **Technical Metadata & Index Labels (`--font-mono`):** `'JetBrains Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace` with `tabular-nums` for section indices (`00`–`05`), project numbers (`01`–`07`), specification headers, and technology tags.
- **Local System Font Stack:** Zero external font CDNs (Google Fonts, Typekit), ensuring zero render-blocking requests and strict privacy preservation.

## 4. Visual Media & Structural Framing

- **Hero Portrait Specification Frame:** Clean architectural `<figure>` framing Lawrence Ramirez's high-resolution WebP/PNG portrait with a monospace header bar (`FIG. 01 // ENGINEER PROFILE · CEBU, PH`) and a two-column `<figcaption>` specification footer (`7 Engineered Systems` · `WCAG 2.1 AA · OWASP`).
- **Case-Study Split Rows:** 16:9 preview frames (`BananaVision`, `CebuCityReplica`, `FingerprintAttendanceSystem`, `CtuSupremeShareSSG`, `NCIP`, `CebuCare`, `Pelec2Midterm` in `.webp` + `.png`) paired with structured engineering contribution lists and understated monospace stack tags.
- **About Avatar:** Crisp `1px`-bordered square-rounded avatar accompanying developer identity and Cebu, Philippines location.

## 5. Icon System (`lucide-react`)
- Standardized on `lucide-react` (v1.58.0) with uniform 24x24 viewBoxes, 1.75 stroke width, and `aria-hidden="true"` decorative semantics.
- Used with restraint for directional link cues (`ArrowUpRight`, `ArrowDown`, `ArrowUp`), theme switching (`SunMedium`, `Moon`), mobile navigation (`Menu`, `X`), search (`Search`), copy feedback (`Copy`, `Check`), and GitHub brand vector marks.

## 6. Restrained Micro-Interactions
- **Immediate Content Visibility:** All sections and case studies render at full opacity (`opacity: 1`) immediately on load without scroll-jacking or fade-in gating.
- **Purposeful Transitions:** Interactive elements use `180ms cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-out-expo`) transitions for border-color shifts, background luminance changes, and `2px` directional arrow nudges.
- **Strict Reduced Motion (`prefers-reduced-motion: reduce`):** Disables all CSS transitions and switches smooth scrolling to `auto`.

## 7. Accessibility & Verification Standards
- **Focus Rings:** Visible `2px solid var(--color-accent)` outline with `3px` offset on all interactive elements (`:focus-visible`).
- **Color Contrast:** All text and interactive states exceed WCAG 2.1 AA (`4.5:1` for normal text, `3:1` for large text and UI components) in both light and dark modes, verified via automated `@axe-core/playwright` audits at `375px` and `1440px`.
- **Zero Horizontal Overflow:** Verified across 5 viewports (`320px`, `375px`, `768px`, `1024px`, `1440px`) and `200%` CSS zoom reflow.
