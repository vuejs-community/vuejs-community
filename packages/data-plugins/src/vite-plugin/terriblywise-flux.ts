import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@terriblywise/flux',
  description: 'The native web, powered by Vite. Write Markdown and HTML; Flux turns them into pages and Vite does the rest.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'markdown',
    'liquid',
    'static-site',
    'ssg',
  ],
  links: {
    github: 'https://github.com/terriblywise/flux',
    npm: 'https://www.npmjs.com/package/@terriblywise/flux',
    website: 'https://github.com/terriblywise/flux#readme',
  },
  source: {
    github: 'terriblywise/flux',
    npm: '@terriblywise/flux',
  },
})
