import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-static-export',
  description: 'Vite plugin for static HTML export from Nunjucks component templates',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'styleguide',
    'static-site',
    'nunjucks',
  ],
  links: {
    github: 'https://github.com/webcoast-dk/vite-plugin-styleguide',
    npm: 'https://www.npmjs.com/package/vite-plugin-static-export',
    website: 'https://github.com/webcoast-dk/vite-plugin-styleguide#readme',
  },
  source: {
    github: 'webcoast-dk/vite-plugin-styleguide',
    npm: 'vite-plugin-static-export',
  },
})
