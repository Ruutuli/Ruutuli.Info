# ruutuli.info

Ruutuli’s static Astro homepage. No backend, tracking, or runtime font requests to third parties.

## Local development

Use Node 24 LTS and npm 10.8.2 or newer. Run these commands from the repo root.

```sh
npm ci
npm run dev
```

Open the local address Astro prints. Before publishing, run `npm run check`, then `npm run build`. Run `npm run preview` to inspect the generated dist directory.

## Editing

- src/config/navigation.ts defines each slug, page name and metadata description. The optional catch-all in src/pages/[...slug].astro generates every route at build time.
- src/config/site.ts sets the title, copyright owner, home headings and quick links (legacy symbol, text, destination). Keep their order for the gallery in src/components/HomePosts.astro, which also holds post tags and icons. Update anchors when changing project IDs or the Commissions heading.
- src/content/profile.ts holds the name, details, roles, intro, biography and hobbies. Edit interests.ts for the media and nature lists. pastimes.ts holds the main fandoms, hobbies, comforts and style notes.
- In socials.ts add {label, url} entries to each group’s links. Omit url for plain text. Set emptyLinks for groups awaiting links.
- In projects.ts set a unique stable id, title and description. Use url for a website, discord for an open invite and status for a short label. Projects without links remain plain text.
- Edit art.ts for commission availability, prices, turnaround estimates and the request form. Edit gallery.ts for artwork paths and captions. Review commissions-notes.md before publishing. boundaries.ts uses heading and paragraph pairs. Section IDs use lowercase headings with spaces replaced by hyphens.
- src/styles/tokens.css defines pastel palette and window radius. global.css handles layout, decorations, focus, reduced motion and mobile breakpoints. Metadata live in src/layouts/SiteShell.astro.

## HTML and CSS design

Set portrait, photo and chibi in src/config/theme.ts to local public asset paths. The profile randomly picks the portrait or photo on each load using a short inline script (portrait by default without JavaScript) and the welcome panel uses Maki Version B. Both images display in full. Other decorations use CSS and system fonts.

## GitHub and Vercel

Create an empty GitHub repository, add its URL with `git remote add origin YOUR_REPOSITORY_URL`, then run `git push -u origin main`. Import that repository into Vercel using the Astro preset, root directory, Node 24, build command `npm run build` and output directory `dist`. No secrets or adapter are needed.

Connect ruutuli.info in Vercel and follow the DNS instructions shown for the domain. astro.config.mjs sets the canonical origin for metadata and sitemap-index.xml. Verify the deployed pages and sitemap before sharing.








Roleplay content and typed preference and permission rows live in src/content/roleplay.ts. See src/content/roleplay-notes.md for private editing notes. Change the OC directory in src/config/site.ts. Interests uses src/content/pastimes.ts for the hobby, style, game, story and music sections.

