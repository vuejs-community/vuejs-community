import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@togana/mini-design-review',
  description: 'Design review comments on real pages: click an element, leave a comment, copy everything as a prompt with source file:line:column. Vite plugin (SPA and TanStack Start) and Next.js config wrapper, plus an in-page comment UI.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'nextjs',
    'design-review',
    'tanstack-start',
  ],
  links: {
    github: 'https://github.com/togana/mini-design-review',
    npm: 'https://www.npmjs.com/package/@togana/mini-design-review',
    website: 'https://togana.github.io/mini-design-review/',
  },
  source: {
    github: 'togana/mini-design-review',
    npm: '@togana/mini-design-review',
  },
})
