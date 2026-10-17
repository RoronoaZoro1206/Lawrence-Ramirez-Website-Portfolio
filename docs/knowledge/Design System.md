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

## 5. Icon System (`lucide-react`)
- **Visual Consistency:** Standardized on `lucide-react` (v1.58.0), an industry-standard icon library with a uniform 24x24 viewBox, 1.75 stroke width, and geometric line consistency.
- **Tree-Shaking & Performance:** Directly imports individual icon symbols (`Code2`, `ArrowUpRight`, `ArrowDown`, `ArrowUp`, `Sparkles`, `SunMedium`, `Moon`, `Terminal`, `Layers`, `Database`, `MapPin`, `CheckCircle2`, `FolderGit2`, `Eye`, `Landmark`, `Fingerprint`, `Briefcase`) ensuring dead code elimination and zero unneeded bundle overhead.
- **Domain Identity:** Each engineered system has a unique domain icon:
  - *BananaVision:* `Eye` (real-time computer vision and defect inference)
  - *Cebu City Government Replica:* `Landmark` (civic infrastructure and public administration)
  - *Biometric Fingerprint Scanner:* `Fingerprint` (hardware SDK and biometric cryptography)
  - *SupremeShare SSG Tracker:* `Briefcase` (student governance asset inventory)
  - *NCIP Region VII Tracker:* `Database` (indigenous peoples information registry)
  - *Developer Portfolio:* `Code2` (frontend architecture and design tokens)
- **Accessibility:** All icons render with `aria-hidden="true"` and inherit parent text color via `currentColor`.
- **Brand Marks:** Maintained dedicated SVG vector path for GitHub within `Icon.tsx`.

## 6. Modern Motion & Micro-interactions (`motion/react`)
- **Declarative Spring Physics:** Powered by `motion/react` (v14.3.0), implementing subtle, GPU-accelerated spring curves and easing (`easeOut`).
- **Scroll-Based Reveals:** Sections and project cards utilize `whileInView` with `viewport: { once: true, amount: 0.1 }` to naturally reveal content as the user scrolls down the page.
- **Interactive Micro-interactions:**
  - Header Theme Toggle: Rotational spring transition and scale feedback on tap.
  - Action Buttons: Smooth `-2px` vertical lift on hover, `0.98` scale feedback on click.
  - Skill Pills: Subtle scale (`1.06`) and `-2px` lift for interactive engagement.
  - Portrait Showcase: Ambient breathing halo and `-6px` elevation on hover.
- **Strict Reduced Motion (`prefers-reduced-motion`):** Every animated component queries `useReducedMotion()`. When active, translation offsets are bypassed and opacity remains static (1), preventing any nausea or disorientation.

## 7. Accessibility & Verification Standards
- **Focus Rings:** Distinct 3px solid outline with 5px offset on all keyboard-focused interactive controls.
- **Color Contrast:** All body text meets or exceeds WCAG AA 4.5:1 ratio against backgrounds in both light and dark modes. Tested with Axe-core with automated delay allowing transitions to settle before contrast calculation.
- **Reduced Motion:** Under `@media (prefers-reduced-motion: reduce)`, smooth scrolling switches to `auto`, and animations/transitions are disabled.
- **Zero Horizontal Overflow:** Tested across 5 viewports (320px, 375px, 768px, 1024px, 1440px) and 200% CSS zoom reflow.

