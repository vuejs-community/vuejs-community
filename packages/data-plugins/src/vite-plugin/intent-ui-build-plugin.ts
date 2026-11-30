import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@intent-ui/build-plugin',
  description: 'Tags every JSX element with a stable id so Intent UI can customize any part of a page. Vite, webpack, Turbopack and Next.js.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'webpack-loader',
    'nextjs',
    'intent-ui',
  ],
  links: {
    github: 'https://github.com/Brayden/intent-ui',
    npm: 'https://www.npmjs.com/package/@intent-ui/build-plugin',
    website: 'https://github.com/Brayden/intent-ui#readme',
  },
  source: {
    github: 'Brayden/intent-ui',
    npm: '@intent-ui/build-plugin',
  },
})
