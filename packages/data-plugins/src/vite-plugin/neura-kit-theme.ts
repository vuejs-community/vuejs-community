import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@neura-kit/theme',
  description: 'Neura Kit theme CSS for apps without Laravel: Tailwind 4 source, a compiled stylesheet, and a Vite plugin for colours, radii and surfaces.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'neura-kit',
    'tailwindcss',
    'theme',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/neura-ui/neura-kit',
    npm: 'https://www.npmjs.com/package/@neura-kit/theme',
    website: 'https://github.com/neura-ui/neura-kit/tree/main/packages/theme#readme',
  },
  source: {
    github: 'neura-ui/neura-kit',
    npm: '@neura-kit/theme',
  },
})
