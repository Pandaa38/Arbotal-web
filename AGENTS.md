# Arbotal Web Agent Instructions

This project is an Astro site with strict TypeScript. Keep changes Astro-first, minimal, and aligned with the existing Spanish content and structure.

## Work Principles
- Prefer Astro components, pages, and layouts over adding a frontend framework.
- Keep business and contact data centralized in [src/config.ts](src/config.ts).
- Reuse the shared utility classes in [src/styles/global.css](src/styles/global.css) before adding new CSS.
- Preserve the existing legal pages and Spanish copy unless the task explicitly changes them.
- Make small, local edits that follow the current page/component patterns.

## SEO And Metadata
- Treat [src/layouts/layout.astro](src/layouts/layout.astro) as the main place for global SEO metadata.
- Add or update page-specific titles, descriptions, canonical tags, and social metadata at the page or layout level, not inside leaf components.
- Use [astro.config.mjs](astro.config.mjs) as the source of truth for site-wide production settings.
- When SEO changes affect legal or tracking behavior, review the legal pages in [src/pages/legal/](src/pages/legal/).

## Analytics And Tracking
- If adding Vercel Analytics or another event tracker, centralize the integration in the layout or a dedicated shared component.
- Check the impact on privacy and cookies before shipping tracking code.
- Keep tracking additions easy to remove or replace later.

## Code Organization
- Prefer reusable shared components for repeated UI patterns.
- Keep component-scoped CSS only for behavior or visuals that cannot live in the shared stylesheet.
- Avoid duplicating content, config, or styles across pages.

## Useful References
- [README.md](README.md) for project context.
- [package.json](package.json) for available scripts.
- [src/config.ts](src/config.ts) for shared content.
- [src/styles/global.css](src/styles/global.css) for the current design system.
- [src/layouts/layout.astro](src/layouts/layout.astro) for the global page shell.
