# Design System

Aesthetic principles, design tokens, color palette, responsive breakpoints, and accessibility rules.

## 1. Direction: Light Editorial
The design reflects a modern editorial publication: warm paper surfaces, crisp typography, generous whitespace, asymmetric layout balances, and vibrant cobalt blue accents.

## 2. Design Tokens (`src/styles/tokens.css`)

| Variable | Value | Semantic Usage |
|---|---|---|
| `--color-bg` | `#F8F7F4` | Warm paper base canvas |
| `--color-surface` | `#FFFFFF` | Cards, panels, elevated sections |
| `--color-text` | `#18181B` | Primary headings and body copy |
| `--color-muted` | `#52525B` | Subheadings, dates, secondary text |
| `--color-accent` | `#2454DB` | Primary action links, active highlights |
| `--color-accent-wash` | `#EDF1FF` | Subtle graphic backgrounds, badge fills |
| `--color-border` | `#DDDDD7` | Dividers, card strokes, rule lines |
| `--font-sans` | System sans-serif stack | Body text and editorial display headings |
| `--font-mono` | System monospace stack | Numbered section badges, technical metadata |

## 3. Typography Hierarchy
- **Hero Display:** Fluid 44px to 88px clamp (`clamp(2.75rem, 6vw + 1rem, 5.5rem)`), weight 700.
- **Section Headings (H2):** Bold editorial titles accompanied by monospace index numbers (`01`, `02`, `03`).
- **Body Copy:** Minimum 16px font size with 1.6 to 1.7 line height for optimal readability.
- **No Third-Party Font CDNs:** Relies entirely on optimized system font stacks (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`), eliminating render-blocking network requests and third-party tracking.

## 4. Geometric Artwork & Visual Details
- Pure CSS and SVG geometric compositions (`HeroGraphic`, `ProjectCard` preview styles: `artwork-interface`, `artwork-structure`, `artwork-systems`).
- Layered grid patterns, diagonal strokes, and concentric arcs replace generic stock photos.
- Artwork containers are marked `aria-hidden="true"` to prevent screen reader clutter.

## 5. Accessibility & Motion Guidelines
- **Focus Rings:** Distinct 3px `#2454DB` outline with 3px offset on all interactive keyboard controls.
- **Color Contrast:** All body text meets or exceeds WCAG AA 4.5:1 ratio against backgrounds; large display headings meet 3:1.
- **Reduced Motion:** Under `@media (prefers-reduced-motion: reduce)`, smooth scrolling is set to `auto` and all CSS transitions/transforms are bypassed.
- **Touch Targets:** All interactive controls maintain at least 44x44px hit areas.
- **Zero Horizontal Overflow:** Tested from 320px mobile viewport up to 1440px desktop screens.
