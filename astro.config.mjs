import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

export default defineConfig({
  site: 'https://jucaeis.github.io',
  base: '/AMC',
  integrations: [
    starlight({
      title: 'AMC',
    }),
  ],
})
