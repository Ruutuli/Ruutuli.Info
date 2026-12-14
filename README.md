# ruutuli.info

Ruutuli’s static Astro homepage. No client scripts, backend, tracking, or runtime font requests to third parties.

## Local development

Use Node 24 LTS and npm 10.8.2 or newer. Run these commands from the repo root.

```sh
npm ci
npm run dev
```

Open the local address Astro prints. Before publishing, run `npm run check`, then `npm run build`. Run `npm run preview` to inspect the generated dist directory.

## Editing

- src/config/navigation.ts defines each slug, page name and metadata description. Keep credits last for the footer. The optional catch-all in src/pages/[...slug].astro generates every route at build time.
- src/config/site.ts sets the title, copyright owner, home headings and quick links (symbol, text, destination). Update anchors when changing project IDs or the Commissions heading.
- src/content/profile.ts holds the name, details, roles, intro, biography and hobbies. Edit interests.ts for fandoms.
- In socials.ts add {label, url} entries to each group’s links. Omit url for plain text. Set emptyLinks for groups awaiting links.
- In projects.ts set a unique stable id, title and description. Optional thumbnail is a local asset path, url is an external destination, and status is a short label. Projects without links remain plain text.
- art.ts, boundaries.ts and credits.ts use heading and paragraph pairs. Section IDs use lowercase headings with spaces replaced by hyphens.
- src/styles/tokens.css defines colors, radius and display font. global.css handles layout, decorations, focus, reduced motion and mobile breakpoints. Font imports and metadata live in src/layouts/SiteShell.astro.

## Artwork

Place optimized web images in public/assets and set paths in src/config/theme.ts such as /assets/profile/ruu.webp. Use forward slashes and match filename case. Empty or absent files fall back at build time. Restart dev or rebuild after adding files.

- portrait fills the square photo. chibi appears under the profile. banner replaces the wordmark and doubles as the Open Graph image, so include the site name in the banner. corner sits at the top right.
- section replaces heading hearts. narutomaki replaces the footer symbol. Replace public/favicon.svg separately to change the browser icon.
- background repeats in 32px tiles. cursor sets the default pointer image on the page background.
- stamp and blinkie decorate the footer. Use still images outside these slots for reduced motion. button is an 88×31 home link.
- Project thumbnails use the same path convention. Adjacent titles identify them. Keep decorative images free of important information and update alt text in components when needed.

## GitHub and Vercel

Create an empty GitHub repository, add its URL with `git remote add origin YOUR_REPOSITORY_URL`, then run `git push -u origin main`. Import that repository into Vercel using the Astro preset, root directory, Node 24, build command `npm run build` and output directory `dist`. No secrets or adapter are needed.

Connect ruutuli.info in Vercel and follow the DNS instructions shown for the domain. astro.config.mjs sets the canonical origin for metadata and sitemap-index.xml. Verify the deployed pages and sitemap before sharing.
