import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@newses/pressroom',
  description: 'A Vite plugin and build command that turn Markdown and Vue into prerendered documentation sites and blogs',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'vue',
    'markdown',
    'static-site-generator',
    'documentation',
    'blog',
  ],
  links: {
    github: 'https://github.com/newses-app/pressroom',
    npm: 'https://www.npmjs.com/package/@newses/pressroom',
  },
  source: {
    github: 'newses-app/pressroom',
    npm: '@newses/pressroom',
  },
})
