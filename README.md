# Programming portfolio

A responsive editorial portfolio built with **React, TypeScript, and Vite**, with light and dark themes and six tab pages (Home, Portfolio, Experience, Skills, Education, Contacts).

## Run locally

Use Node.js **22.12 or newer** (CI runs Node.js 22).

```sh
npm ci
npm run dev
```

Open http://localhost:3000 (`dev.bat` / `./dev.sh` do the same). The development and preview servers listen on port 3000 on all network interfaces.

```sh
npm run build     # TypeScript checking and Vite production build
npm run preview   # Local production preview at http://localhost:3000
npm test          # Link safety, data contract, contact form, and tab router tests
npm run typecheck
npm run format:check
```

The build outputs static assets to `dist/`. Vite preview is a local validation server, not a production hosting service. Production hosting is configured for Vercel in `vercel.json` (build command, SPA rewrite, security headers, and Content-Security-Policy).

## Add your content

Edit `src/data/portfolio.ts` for your name, programming focus, introduction, background, projects, skills, experience, education, certifications, email, and social links.

- When `experiences` is empty (`[]`), the Experience tab renders a dedicated student / early-career readiness state with links to Portfolio, Education, and Contacts; adding `ExperienceItem` records switches it automatically to the chronological experience ledger. Entries marked `placeholder: true` remain supported if needed and show a "Details coming soon" badge.
- Optional project `url` and `sourceUrl` accept absolute HTTPS destinations. Missing or invalid destinations produce no clickable link.
- Add `profile.email` as a plain email address, and real `profile.socialLinks` as `{ label, url }` entries.
- Project screenshots live in `public/images/` and are referenced by each project's `image` (PNG fallback), `imageWebp` (served first), and `imageAlt`. When you replace a screenshot, regenerate its WebP copy at the PNG's full resolution (a unit test checks the sizes match). Supply appropriate text alternatives for meaningful images.
- The page title, description, and social sharing tags are in `index.html`; the favicon is in `public/`. On Vercel the build makes the sharing image URL absolute from the project's production domain automatically.

## Structure

```text
src/
  components/       Page sections and reusable presentation components
  data/portfolio.ts Typed personal content and project records
  lib/links.ts      Safe external and email destination handling
  lib/router.ts     Tab routing from URL hash, query, or path
  lib/contact.ts    Contact form validation and safe submission
  styles/          Design tokens and responsive CSS
  App.tsx          Page composition
  main.tsx         React entry point
scripts/verify-ui.mjs Browser verification
tests/             Link, data, contact form, and router tests
docs/              Design specification, preview, and implementation plan
```

Adjust colors, fonts, spacing, and radii in `src/styles/tokens.css`. Main page sections use semantic landmarks and headings. Decorative graphics are hidden from assistive technology. All important content appears immediately; reduced-motion preferences disable transitions and smooth scrolling.

## Browser verification

With the Vite server running, execute `npm run test:ui`. The test uses installed Google Chrome by default. To use installed Edge in PowerShell:

```powershell
$env:PLAYWRIGHT_CHANNEL = 'msedge'
npm run test:ui
```

The test targets `http://127.0.0.1:3000` by default; set `PORTFOLIO_TEST_URL` to test another address. The checks cover five viewport widths, overflow, simulated 200% CSS zoom, keyboard skip navigation, tab and history navigation, contact form validation, reduced motion, browser errors, and desktop/mobile axe accessibility checks on every tab. Screenshots and JSON results are written to ignored `artifacts/`.

Automated accessibility tests do not replace assistive-technology and real-device testing. Current visual inspection used Chrome desktop and mobile-sized viewports; actual mobile Safari/Android devices have not been tested.

## Security and scope

There is no backend, login, database, or remote font service. The contact form validates and sanitizes input in the browser, then opens a pre-filled email draft; it posts to a server only if `VITE_CONTACT_ENDPOINT` is set to a same-origin path or HTTPS URL. Vercel Analytics and Speed Insights load from the site's own origin when deployed on Vercel. React escapes text, destination helpers allow only supported protocols, and new-tab links use `noopener noreferrer`. Client content and `VITE_` environment variables are public; never put credentials in them.

Response headers and the Content-Security-Policy are set in `vercel.json`. New APIs, CMS content, or authentication require their own design and security review.
