# Portfolio implementation plan

**Goal:** Build the approved responsive portfolio foundation now.
**Architecture:** React components receive typed local content. Vite serves development and produces static assets. Semantic CSS tokens establish the visual system.
**Stack:** React, TypeScript, Vite, authored CSS.
**Spec:** ../specs/2026-10-15-portfolio-design.md

The user's instruction to implement now authorizes inline execution without further planning gates. This folder has no Git repository; do not create an unrelated checkout or publish.

## Tasks

- [ ] Scaffold package/configuration and typed content. Write and run failing link validation tests, then implement protocol validation.
- [ ] Build focused Header, Hero, ProjectCard, About, Contact, Footer, Icon, and SectionHeading components. Keep missing personal information explicit. Render no fake destinations.
- [ ] Implement warm editorial tokens, responsive layouts, geometric artwork, focus states, and reduced motion. Keep all content visible without animation.
- [ ] Run TypeScript/build, meaningful browser checks for navigation, responsive overflow, keyboard focus, and accessibility; inspect desktop/mobile screenshots.
- [ ] Run Codex Security workflow and dependency audit, resolve actionable issues, document results and local start instructions.

## Verification focus

Untrusted URL protocols; missing destinations; long content on narrow screens; keyboard-only navigation; reduced motion. Test URL behavior with Node's test runner; exercise user-facing flows in a browser. Visual styling uses browser inspection rather than implementation-mirroring unit tests.

## Execution record

- Planning: prior brainstorming/design and Context7 evidence carried forward. UI/UX Pro Max React guidance consulted. User explicitly requested immediate implementation.
- Scope: local implementation only; deployment, personal content, and advanced features await future instructions.
