# Testing and Accessibility

Testing workflows, quality verification commands, and accessibility standards for Website Portfolio.

## 1. Automated Testing Pipeline

### Unit & Security Tests
- **Command:** `npm test` (`node --test tests/*.test.ts`)
- **Scope:** Runs Node.js native test runner (115 unit tests across `links.test.ts`, `portfolio.test.ts`, and `sections-and-contact.test.ts`) to verify link sanitization, section data contracts, student Experience readiness state, Contact form validation, tab router resolution, WebP asset parity, and social metadata helpers.
- **Criteria:**
  - Rejects insecure `http://`, `javascript:`, `data:`, `file:`, and relative paths.
  - Rejects URLs containing embedded credentials (`https://user:pass@host`).
  - Rejects placeholder emails (`[Your email]`) and addresses containing carriage returns (`\r`) or newlines (`\n`).

### Type Safety Verification
- **Command:** `npm run typecheck` (`tsc -b --pretty false`)
- **Scope:** Verifies that TypeScript types across `src/`, `scripts/`, and `tests/` compile without errors or implicit `any` fallbacks.

### Production Build Verification
- **Command:** `npm run build` (`tsc -b && vite build`)
- **Scope:** Performs full typecheck and generates optimized production bundle in `dist/`.

### Code Formatting
- **Command:** `npm run format:check` / `npm run format`
- **Scope:** Prettier enforcement across source code, stylesheets, configuration, and documentation.

## 2. Browser & Accessibility Verification (`scripts/verify-ui.mjs`)

The project uses Playwright with `@axe-core/playwright` to conduct automated end-to-end and accessibility checks.

### Verification Matrix
- **Command:** `npm run test:ui` (or with local preview: `PORTFOLIO_TEST_URL=http://127.0.0.1:4173 npm run test:ui`)
- **Viewports Tested:**
  - 320px (Mobile S)
  - 375px (Mobile M)
  - 768px (Tablet)
  - 1024px (Desktop)
  - 1440px (Large Desktop)
- **Zero Horizontal Overflow:** Asserts `document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1` across all 5 widths.
- **Accessibility Violations:** Audits against WCAG 2.0 A/AA, WCAG 2.1 AA, and Best Practices tags via axe-core. Target is **0 violations**.
- **Keyboard Skip Link Navigation:** Pressing `Tab` from document root focuses the hidden "Skip to content" link, and pressing `Enter` moves active focus to `#main`. Verified on a non-Home tab (`#portfolio`) too: the skip link and Back-to-top button keep the active tab and its URL hash.
- **Tab Navigation:** Each tab gets its own document title (`Lawrence Ramirez — BSIT Student & Aspiring Full-Stack / AI Systems Engineer` on Home, `<Tab> — Lawrence Ramirez` elsewhere), starts at the top instantly even when switched from a scrolled position, Portfolio screenshots load as WebP, and the Experience student readiness card CTAs (`#portfolio`, `#education`, `#contacts`) navigate cleanly across tabs in both Light and Dark themes.
- **Certificate Modal Focus:** Opening the modal focuses its Close button, Tab and Shift+Tab stay inside, and Escape returns focus to the Inspect button. At 640x360 (a 1280x720 screen at 200% zoom) Tab reaches the scrollable certificate body, PageDown scrolls it, and axe `scrollable-region-focusable` passes.
- **History Traversal:** Loading `/#main`, switching to Portfolio, then pressing Back shows Home again (the tab recorded on that history entry).
- **Landmarks:** The Back-to-top button is audited while visible and must sit inside a landmark (axe `region`).
- **CSS Zoom Reflow:** Simulates 200% zoom and verifies no horizontal scrollbar or broken layouts emerge.
- **Reduced Motion Compliance:** Simulates `prefers-reduced-motion: reduce` and verifies `scrollBehavior` switches to `auto`.
