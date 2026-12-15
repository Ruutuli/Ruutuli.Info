import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
export default defineConfig({
  site: 'https://ruutuli.info',
  base: '/',
  output: 'static',
  integrations: [sitemap({ filter: url => !url.endsWith('/boundaries/') })],
})

