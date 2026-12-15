# [ruutuli.info](https://ruutuli.info)

Hi, I’m Ruu! This is my personal site for my art, OCs, commissions and other projects.

Built with Astro. To run it locally, use `npm ci` followed by `npm run dev`.

## Deploy to GitHub Pages

Every push to `main` runs [Deploy to GitHub Pages](https://github.com/Ruutuli/Ruutuli.Info/actions/workflows/deploy.yml). To redeploy manually, open that workflow, select **Run workflow**, choose **main**, and run it. Only `main` can deploy.

In [Settings → Pages](https://github.com/Ruutuli/Ruutuli.Info/settings/pages), choose **GitHub Actions** as the source and set the custom domain to `ruutuli.info`. Keep the domain's DNS pointed at GitHub Pages and enable **Enforce HTTPS** once the certificate is ready.

The [official Astro action](https://github.com/withastro/action) builds the site with Node.js 24 and publishes the contents of `dist/` through GitHub Pages. Keep `site` set to `https://ruutuli.info` and `base` set to `/` in `astro.config.mjs`. Astro copies `public/CNAME` into the build.

To check a release locally, run `npm ci`, `npm run check`, `npm run build` and `npm run preview`. Open the printed URL at the root and check navigation and assets. After deployment, check the workflow result and [live site](https://ruutuli.info/).
