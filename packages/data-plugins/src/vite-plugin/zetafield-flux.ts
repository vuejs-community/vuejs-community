import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@zetafield/flux',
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
    github: 'https://github.com/zetafield/flux',
    npm: 'https://www.npmjs.com/package/@zetafield/flux',
    website: 'https://github.com/zetafield/flux#readme',
  },
  source: {
    github: 'zetafield/flux',
    npm: '@zetafield/flux',
  },
})
