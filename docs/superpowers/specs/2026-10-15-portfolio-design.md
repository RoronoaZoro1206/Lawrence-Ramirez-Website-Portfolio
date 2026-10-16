# Programming portfolio — initial design specification

Status: implemented locally following the user's explicit instruction to proceed. React + TypeScript use Vite for development and production builds. Personal content remains explicitly labeled placeholders.

## Purpose and scope

Create a professional personal programming portfolio that makes the introduction, projects, technical skills, and contact information easy to find. Prioritize the responsive visual foundation and reusable components. Personal details, audience specialization, projects, credentials, technology expertise, and contact destinations have not been supplied and must remain explicitly labeled placeholders.

The initial release consists of one static page: navigation, introduction, selected projects, about and skills, contact, and footer. Advanced functionality is deferred until requested. No contact submission service, authentication, database, analytics, CMS, project filters, blog, or theme switcher is included.

## Direction and alternatives

The user selected light editorial: warm white, bold typography, restrained blue accents. Dark studio would emphasize atmosphere; developer workspace would emphasize technical panels. The selected direction gives the work priority and keeps the page easy to scan.

The user further emphasized modern, professional, clean, and cool. Translate this into confident typography, precise alignment, restrained color, generous whitespace, and distinctive geometric artwork. Keep project content visually dominant. Small hover details provide personality while preserving an uncluttered professional presentation.

Use an asymmetric desktop introduction, fine dividers, numbered section labels, ample whitespace, and large project preview areas. Avoid simulated terminals, fake statistics, fabricated testimonials, skills percentages, and invented employment or availability claims.

See `../../design/portfolio-layout.svg` for the illustrative desktop and mobile composition. The preview is a design artifact, not a running or responsive website.

## Design system

| Token | Proposed value / use |
| --- | --- |
| Background | #F8F7F4, warm paper |
| Surface | #FFFFFF, cards and panels |
| Text | #18181B, headings and primary text |
| Muted text | #52525B, secondary content |
| Accent | #2454DB, links and primary action |
| Accent wash | #EDF1FF, decorative graphic backgrounds |
| Border | #DDDDD7, nonessential dividers |
| Focus | 3px #2454DB outline with 3px offset |
| Display / body | System sans-serif initially; bold display, regular body |
| Detail | System monospace for numbering and small section labels |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px |
| Radius | 8px controls, 16px project media |
| Content width | 1200px maximum with fluid outer gutters |

Desktop headings scale toward 88px; mobile toward 44px using fluid sizing and natural wrapping. Body text is at least 16px with 1.6 line height. Controls have at least 44px touch targets. Fonts are local system fonts at this stage, avoiding a third-party font request and keeping the design independently usable.

Use 160ms color transitions and up to 200ms small decorative transforms. Respect reduced motion. Essential content is visible immediately; motion never gates reading or navigation. Decorative artwork is noninteractive and hidden from assistive technology.

## Page composition

1. **Header:** `[Your name]` wordmark and Work, About, Contact section links. On narrow screens, links occupy a second row and remain visible; no menu script is necessary for three links.
2. **Introduction:** a small portfolio label, the editorial display heading “Code. Craft. Curiosity.”, `[Your programming focus]`, and a labeled introduction slot. A working “Explore my work” anchor leads to the work section. A geometric blue composition supplies visual interest without implying a real project or personal credential.
3. **Selected projects:** one large feature card followed by two smaller cards. Each displays a visible “Placeholder project” label, abstract preview artwork, `[Project title]`, `[Project description]`, and `[Technologies]`. Missing URLs do not render clickable links; no fake detail pages or inert link controls.
4. **About and skills:** two columns on desktop, stacked on mobile. `[Your background and approach]` and `[Skill / tool]` labels preserve the intended hierarchy without inventing expertise. No progress meters or unsupported proficiency ratings.
5. **Contact:** large invitation heading with `[Your contact introduction]`. Missing email and social URLs appear as clearly labeled text slots, not active destinations. Real contact links can be added through the content module later.
6. **Footer:** `[Your name]`, a link back to the introduction, and a small portfolio label.

## Responsive and accessible behavior

Use semantic header, nav, main, section, and footer landmarks; one h1; correctly nested headings; a visible-on-focus skip link; descriptive link labels; keyboard focus indicators; and normal document reading order.

Start with a single column. At 768px, project, about, and introduction layouts use two columns when content fits. On small screens the decorative hero graphic follows the introduction at a reduced size. Avoid horizontal scrolling at 320px, support 200% zoom, wrap long titles/tags, and do not rely on hover or color alone.

Verify normal text contrast at least 4.5:1, large text at least 3:1, and essential control/focus indicators at least 3:1 against adjacent colors. Pale dividers are decorative and cannot be the sole indication of an interactive control.

## Proposed architecture

Required tooling: Vite as the frontend build tool and development server. Proposed UI stack: React with TypeScript and authored CSS. Use the official React TypeScript template as the configuration baseline, with reusable typed components and no routing dependency for the initial single-page layout. Production output is a static asset bundle in `dist`; React renders the page in the browser.

- `index.html`: document metadata, viewport, root mount, and entry script.
- `vite.config.ts`: Vite configuration with the official React plugin.
- `src/main.tsx`: React entry point and global style imports.
- `src/App.tsx`: page composition and section ordering.
- `src/components/`: focused Header, Hero, SectionHeading, ProjectCard, About, Contact, and Footer React components.
- `src/data/portfolio.ts`: typed profile, projects, skills, and optional destinations. Visible placeholder status is explicit.
- `src/styles/tokens.css`: semantic design variables.
- `src/styles/global.css`: reset, typography, accessibility, and shared layout primitives.
- `public/`: local static assets only.

Components receive typed props; they do not fetch data. Content renders as escaped text. Project links render only when a real, permitted destination exists. Optional missing fields are omitted or rendered as labeled placeholders. No generic component framework or dependency-heavy animation system is needed for this scope.

Development commands: `npm run dev` starts Vite; `npm run build` runs `tsc -b && vite build`; `npm run preview` previews the generated bundle locally. Vite transpilation does not replace TypeScript checking. Preview is for local verification, not a production hosting service. Select supported compatible dependency versions and verify Node requirements when scaffolding, then retain the package lockfile.

## Security plan and current limits

Codex Security's Standard scan is reviewing the implemented first-party source. Dependency advisory auditing is a separate check. Review findings and limitations are retained in the generated scan report; no absolute security assurance is claimed.

For the implementation review, examine content rendering, link destinations, external resources, client bundle exposure, dependencies, and build configuration. Do not render raw HTML from content, place secrets in browser-visible files, or enable unnecessary server endpoints. Validate destination protocols before rendering links and use safe external-link behavior where applicable. Keep third-party runtime resources absent from the initial foundation.

Treat all client-side configuration, including `VITE_` environment variables, as public. Keep development and preview servers bound to loopback unless network access is explicitly needed; do not configure unrestricted allowed hosts. Review generated assets for unintended confidential content.

Hosting has not been selected. Deployment-specific security headers and public indexing policy must be reviewed before publishing; the initial placeholder site should carry noindex metadata. A later form or CMS introduces new trust boundaries and requires its own design and security review.

## Acceptance and verification

- Vite development server starts successfully; TypeScript checks and the Vite production build pass; the generated site renders through the local preview server.
- Desktop and mobile browser inspection at 375, 768, 1024, and 1440px; additional 320px overflow and 200% zoom checks.
- Keyboard traversal reaches every real action in logical order, with visible focus and working anchors.
- Reduced-motion mode preserves complete readable content.
- All unknown personal content is visibly labeled; no fabricated names, claims, projects, or destinations.
- Content edits require changing the typed content module rather than duplicating markup.
- Security review records findings and limitations against actual source; dependency audit is reported separately.

## Tool evidence

- Brainstorming: explored three directions; user selected light editorial.
- UI/UX Pro Max: read the official skill and ran its design-system generator. The initial developer-oriented result mismatched the brief (documentation/dark mode), so it was rejected. A narrower personal-portfolio query yielded a monochrome/blue palette and portfolio guidance. Adopted relevant palette/accessibility guidance; declined handwritten typography, brutalist treatment, and scroll storytelling to preserve the user's chosen direction. The above tokens are curated decisions, not an unmodified generated system.
- Context7: `/vitejs/vite` confirmed the official React TypeScript template, `vite` / `vite build` / `vite preview` commands, separate TypeScript checks, and the local-only purpose of preview. References: https://vite.dev/guide/ and https://vite.dev/guide/cli.html. This replaces the earlier Astro recommendation following the explicit Vite requirement.
- UI/UX Pro Max source: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.

## Next stage

The layout foundation is implemented. Replace placeholder personal content as the user supplies it. Advanced functionality remains out of scope until further instructions.
