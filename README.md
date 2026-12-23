# MADS

The MADS website uses the Next.js App Router, React, TypeScript, Tailwind CSS and custom CSS. It builds to a static site with eight portfolio case studies and seven service detail pages.

## Run locally

Use Node.js 24 with npm. Run `npm ci` from the repository root, then `npm run start:local`. Open http://localhost:3000.

## Build and deploy

Run `npm run build` to generate the case artwork and export the site. Run `npm run check` for TypeScript checks. Publish the contents of `out/` to a static host that supports directory index files. For a Git-based deployment, use `npm ci` for installation, `npm run build` for the build command and `out` as the publish directory.

## Edit the website

- Home and company copy live in `app/content.ts` and `app/page.tsx`.
- Service-specific descriptions and sample scenarios live in `app/services/catalog.ts`.
- Portfolio captions and ordering live in `app/portfolio/page.tsx`. Case studies live in `app/projects.ts`.
- Update the sample workflows in `app/flows.ts` and their short annotations in `app/flowLabels.ts`.
- Edit `artwork/covers.mjs` for the generated case illustrations. The build rewrites files in `public/cases/`.
- See `app/globals.css`, `app/diagram.css` and the route styles for typography, layout and motion.

## Before launch

The project brief form prepares text locally for copying or downloading. It does not deliver email or store submissions. Search engine indexing is disabled in `app/layout.tsx`. The portfolio uses illustrative records and anonymized names.
