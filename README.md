# vistrel.tech

Marketing site for Vistrel Visual: LED posters, LED walls, installation, lighting (coming soon) and the Vistrel Cloud service. The **Log in** button links to the app at https://app.vistrel.cloud. This repo never touches the app.

- Astro static site, output in `dist/`
- Hosted on its own Netlify site (`netlify.toml`)
- Quote form uses Netlify Forms (form name `quote`), no database

## Run locally

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # static files in dist/

## Where things live

- `src/pages/` one file per page
- `src/site.ts` app link, nav and download links
- `src/content/guides/` buying guides, one Markdown file each, published at `/guides/<file name>/`
- `src/components/Seo.astro` page titles, descriptions, link previews and structured data. Keep it in the layout through any redesign
- `src/data/faqs.ts` questions on the posters and walls pages
- `src/styles/global.css` colors, type (Archivo, wide for headings) and shared layout classes. Light sections use `.paper`
- `public/brand/` SVG logos straight from the Vistrel brand pack (never retype the logo)
- `public/images/` product photos and Vistrel Cloud screenshots (same sources as the spec sheets). `lobby`, `max/` and `posters/` are 3D renders; `stage` is a real install photo with a sample slide on the wall
- `public/downloads/` spec sheet and brochure PDFs

## Rules

- Vistrel Cloud is marketed with posters only. Walls run from a NovaStar processor fed by ProPresenter or other presentation software.
- Never name a panel supplier. Use approved Vistrel names and VP- codes.
- No prices on the site.
