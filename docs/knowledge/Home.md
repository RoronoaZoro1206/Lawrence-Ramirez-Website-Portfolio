# Programming Portfolio Knowledge Base

Centralized documentation and project knowledge for the **Programming Portfolio** repository.

## Project Documentation
- [[Architecture]] — System architecture, technology stack, data flow, and security boundaries.
- [[Design System]] — Warm editorial design tokens, color palette, typography, and responsive rules.
- [[Components and Layout]] — Detailed breakdown of React presentation components, hierarchy, and props.

## Development Knowledge
- [[Development Decisions]] — Architectural, technical, and operational decisions log.
- [[Testing and Accessibility]] — Playwright UI validation, axe-core WCAG audits, and security test suites.

## Tools
- **Graphify:** Source-code knowledge graph, module relationships, and dependency mapping (`graphify-out/`).
- **Obsidian:** Human-readable project documentation and linked Markdown notes (`docs/knowledge/`).
- **ICM:** Persistent project memory database (`.icm/memories.db`).

## Repository Principles
- All content and state are strictly static and client-side; no backend or database dependencies.
- Personal profile, verified projects (BananaVision, Cebu City Government Replica), and technical skills are maintained in `src/data/portfolio.ts`.
- Destination URLs are strictly sanitized to allow only absolute HTTPS destinations.
- All layouts must pass WCAG 2.1 AA accessibility standards without horizontal overflow down to 320px width.
