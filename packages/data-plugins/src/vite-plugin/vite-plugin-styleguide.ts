import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-styleguide',
  description: 'Vite plugin for rendering components from Nunjucks templates with API endpoints',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'styleguide',
    'nunjucks',
    'components',
  ],
  links: {
    github: 'https://github.com/webcoast-dk/vite-plugin-styleguide',
    npm: 'https://www.npmjs.com/package/vite-plugin-styleguide',
    website: 'https://github.com/webcoast-dk/vite-plugin-styleguide#readme',
  },
  source: {
    github: 'webcoast-dk/vite-plugin-styleguide',
    npm: 'vite-plugin-styleguide',
  },
})
