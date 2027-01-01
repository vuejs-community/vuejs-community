import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-shopivite',
  description: 'Vite plugin for Shopify themes with direct asset builds, Liquid snippet generation, and production theme packaging.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'shopify',
    'shopify-theme',
    'shopify-cli',
    'liquid',
    'theme-development',
  ],
  links: {
    github: 'https://github.com/subaladhikari/vite-plugin-shopivite',
    npm: 'https://www.npmjs.com/package/vite-plugin-shopivite',
    website: 'https://github.com/subaladhikari/vite-plugin-shopivite#readme',
  },
  source: {
    github: 'subaladhikari/vite-plugin-shopivite',
    npm: 'vite-plugin-shopivite',
  },
})
