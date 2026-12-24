import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@picomark/vite',
  description: 'Vite plugin that imports Markdown files as HTML and frontmatter, with picomark.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'frontmatter',
    'markdown',
    'picomark',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/filipsobol/picomark',
    npm: 'https://www.npmjs.com/package/@picomark/vite',
    website: 'https://picomark.dev',
  },
  source: {
    github: 'filipsobol/picomark',
    npm: '@picomark/vite',
  },
})
