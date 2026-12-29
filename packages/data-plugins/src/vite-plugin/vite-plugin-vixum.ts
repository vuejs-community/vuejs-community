import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-vixum',
  description: 'The Vite side of the vixum Rust crate: axum renders the HTML document of a Vite SPA',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'axum',
    'rust',
    'seo',
    'spa',
    'tanstack-router',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/riipandi/vixum',
    npm: 'https://www.npmjs.com/package/vite-plugin-vixum',
    website: 'https://github.com/riipandi/vixum/tree/main/plugin#readme',
  },
  source: {
    github: 'riipandi/vixum',
    npm: 'vite-plugin-vixum',
  },
})
