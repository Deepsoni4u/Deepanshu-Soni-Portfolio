# Performance optimization notes

This update targets the measured desktop Lighthouse bottlenecks while preserving the portfolio's sections, text, forms, and visual theme.

## Changes in this revision

- Split all below-the-fold portfolio sections into separate Next.js dynamic chunks.
- Added an IntersectionObserver-based `DeferredSection` mount. Sections are mounted shortly before entering the viewport, and their anchor IDs remain available for navbar/contact navigation.
- Removed Framer Motion from the initial Hero and Navbar bundle. Their entrance effects and mobile drawer now use lightweight CSS animations; section-level motion remains available in deferred chunks.
- Kept Three.js/R3F behind the explicit **Enable interactive 3D** action and Deep AI behind its launcher.
- Changed LinkedIn embeds to click-to-load. No LinkedIn iframe or third-party embed request is made until a visitor explicitly loads a post.
- Re-encoded the navbar logo as a small animated WebP, and converted the portrait and corporate project image to WebP.
- Kept the five optimized project preview WebP assets and updated image references.
- Enabled AVIF/WebP output for Next.js image optimization.
- Added browser caching for `/images/*` assets (30 days, with stale-while-revalidate).
- Kept the existing metadata, API routes, Supabase integration, admin pages, contact form, and portfolio content.

## Verification

- TypeScript/TSX syntax transpilation check: passed for the changed TSX files.
- Full dependency install and production build: not completed in this environment because `npm ci` timed out. Run `npm ci` and `npm run build` locally or in Vercel before treating the revision as production-verified.
- A Lighthouse score is environment-dependent. The goal is 95+ desktop while retaining strong mobile performance; only a fresh deployed PageSpeed report can confirm the result.
