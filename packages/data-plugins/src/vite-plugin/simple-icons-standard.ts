import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'simple-icons-standard',
  description: 'Convert static SVG icons to the Simple Icons single-path format and check the result.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'simple-icons',
    'svg',
    'icons',
    'single-path',
    'svg-converter',
    'validation',
    'cli',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/simple-icons/standard',
    npm: 'https://www.npmjs.com/package/simple-icons-standard',
    website: 'https://standard.simpleicons.org/',
  },
  source: {
    github: 'simple-icons/standard',
    npm: 'simple-icons-standard',
  },
})
