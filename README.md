# Programming portfolio

A responsive light editorial portfolio built with **React, TypeScript, and Vite**. Warm white surfaces, cobalt accents, geometric CSS artwork, and reusable components provide the initial visual foundation.

## Run locally

Use Node.js **24 LTS** (the verification environment used 24.16.0).

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173. The development server binds to loopback only.

```sh
npm run build     # TypeScript checking and Vite production build
npm run preview   # Local production preview at http://127.0.0.1:4173
npm test          # URL and email destination tests
npm run typecheck
npm run format:check
```

The build outputs static assets to `dist/`. Vite preview is a local validation server, not a production hosting service. Hosting is not configured.

## Add your content

Edit `src/data/portfolio.ts` for your name, programming focus, introduction, background, project details, skills, email, and social links. Placeholder labels are intentional; the sample artwork does not represent real projects or claim any personal expertise.

- Set project `placeholder` to `false` when its real content is ready.
- Optional project `url` and `sourceUrl` accept absolute HTTPS destinations. Missing or invalid destinations produce no clickable link.
- Add `profile.email` as a plain email address, and real `profile.socialLinks` as `{ label, url }` entries.
- Replace illustrative project artwork in `src/components/ProjectCard.tsx` when your screenshots are available. Supply appropriate text alternatives for meaningful images.
- Update title, description, and favicon in `index.html` / `public/` before publication. Remove `noindex, nofollow` only when the final content is ready to be indexed.

## Structure

```text
src/
  components/       Page sections and reusable presentation components
  data/portfolio.ts Typed personal content and project records
  lib/links.ts      Safe external and email destination handling
  styles/          Design tokens and responsive CSS
  App.tsx          Page composition
  main.tsx         React entry point
scripts/verify-ui.mjs Browser verification
tests/             URL boundary tests
docs/              Design specification, preview, and implementation plan
```

Adjust colors, fonts, spacing, and radii in `src/styles/tokens.css`. Main page sections use semantic landmarks and headings. Decorative graphics are hidden from assistive technology. All important content appears immediately; reduced-motion preferences disable transitions and smooth scrolling.

## Browser verification

With the Vite server running, execute `npm run test:ui`. The test uses installed Google Chrome by default. To use installed Edge in PowerShell:

```powershell
$env:PLAYWRIGHT_CHANNEL = 'msedge'
npm run test:ui
```

To test the production preview instead, set `PORTFOLIO_TEST_URL` to `http://127.0.0.1:4173`. The checks cover five viewport widths, overflow, simulated 200% CSS zoom, keyboard skip navigation, section anchors, reduced motion, browser errors, and desktop/mobile axe accessibility checks. Screenshots and JSON results are written to ignored `artifacts/`.

Automated accessibility tests do not replace assistive-technology and real-device testing. Current visual inspection used Chrome desktop and mobile-sized viewports; actual mobile Safari/Android devices have not been tested.

## Security and scope

There is no backend, login, database, contact submission, analytics, remote font service, or runtime API integration. React escapes text, destination helpers allow only supported protocols, and new-tab links use `noopener noreferrer`. Client content and `VITE_` environment variables are public; never put credentials in them.

Before publishing, choose hosting and configure appropriate HTTPS and response headers. New forms, APIs, CMS content, or authentication require their own design and security review. This foundation intentionally leaves advanced features for later requirements.
