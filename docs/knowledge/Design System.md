# Design System

Aesthetic principles, dual-mode design tokens (Light and Dark mode), theme management, typography, responsive breakpoints, and accessibility standards.

## 1. Aesthetic Direction: Modern Editorial & Dark Mode

The portfolio balances modern editorial sophistication with high-performance digital clarity:
- **Light Mode:** Crisp slate-white canvas (`#f8fafc`), clean surface elevations, deep typography (`#0f172a`), and royal cobalt blue accents (`#1d4ed8`).
- **Dark Mode:** Deep space midnight canvas (`#090d16`), dark slate cards (`#111827`), ambient luminous blue glow (`#3b82f6`), and high-contrast text (`#f8fafc`).
- **Interactive Theme Switching:** Seamless light/dark toggle button in the header with smooth CSS transitions (`240ms ease`), persistence in `localStorage`, and automatic synchronization with system preferences (`prefers-color-scheme`).

## 2. Design Tokens (`src/styles/tokens.css`)

| Variable | Light Mode | Dark Mode (`[data-theme='dark']`) | Semantic Usage |
|---|---|---|---|
| `--color-bg` | `#f8fafc` | `#090d16` | Base canvas background |
| `--color-surface` | `#ffffff` | `#111827` | Cards, panels, elevated surfaces |
| `--color-surface-hover` | `#f1f5f9` | `#1a2234` | Hover state for interactive controls |
| `--color-surface-glass` | `rgba(255, 255, 255, 0.88)` | `rgba(17, 24, 39, 0.88)` | Sticky header & floating badges |
| `--color-text` | `#0f172a` | `#f8fafc` | Primary titles and body copy |
| `--color-muted` | `#526075` | `#94a3b8` | Subheadings, dates, metadata (WCAG AA) |
| `--color-accent` | `#1d4ed8` | `#3b82f6` | Primary action links, active highlights |
| `--color-accent-wash` | `#eff6ff` | `rgba(59, 130, 246, 0.15)` | Accent backgrounds and pill fills |
| `--color-border` | `#e2e8f0` | `#1e293b` | Dividers, card strokes, rule lines |
| `--color-badge-bg` | `#f1f5f9` | `#1e293b` | Technology tag backgrounds |
| `--color-badge-text` | `#334155` | `#e2e8f0` | Technology tag typography |
| `--color-glow` | `rgba(29, 78, 216, 0.15)` | `rgba(59, 130, 246, 0.25)` | Ambient halo behind portrait & cards |

## 3. Typography Hierarchy

- **Hero Display:** Fluid 59px to 98px clamp (`clamp(64px, 6.9vw, 98px)`), weight 600, letter-spacing -0.075em.
- **Section Headings (H2):** Bold editorial titles accompanied by monospace index numbers (`01`, `02`, `03`).
- **Body Copy:** Minimum 15px font size with 1.65 line height for optimal readability.
- **System Font Stacks Exclusively:** Relies entirely on optimized system font stacks (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`), eliminating external render-blocking font CDNs (Google Fonts, Typekit) and privacy tracking.

## 4. Visual Media & Interactive Artwork

- **Hero Portrait Showcase:** High-resolution portrait of Lawrence Ramirez with an ambient animated gradient halo, rounded frame, pulsating green status badge (`Available for opportunities`), technology badge (`Full-Stack & Edge AI`), and quick stat card (`6+ Engineered Systems`).
- **About Section Avatar:** Circular avatar thumbnail accompanying developer identity and Cebu, Philippines location.
- **Project Card Mockups:** Pure CSS/SVG compositions (`interface`, `structure`, `systems`) dynamically adapting their palettes across light and dark modes.

## 5. Accessibility & Motion Standards

- **Focus Rings:** Distinct 3px solid outline with 5px offset on all keyboard-focused interactive controls.
- **Color Contrast:** All body text meets or exceeds WCAG AA 4.5:1 ratio against backgrounds in both light and dark modes.
- **Reduced Motion:** Under `@media (prefers-reduced-motion: reduce)`, smooth scrolling switches to `auto`, and animations/transitions are disabled.
- **Zero Horizontal Overflow:** Tested across 5 viewports (320px, 375px, 768px, 1024px, 1440px) and 200% CSS zoom reflow.
