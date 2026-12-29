import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@mothtrap/vite',
  description: 'The Mothtrap plugin for Vite: it uploads the source maps of your build, with no release and no second command.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'mothtrap',
    'error-tracking',
    'source-maps',
    'vite-plugin',
    'vite',
    'debug-id',
  ],
  links: {
    github: 'https://github.com/amedina068/mothtrap-js',
    npm: 'https://www.npmjs.com/package/@mothtrap/vite',
    website: 'https://mothtrap.amedina.me',
  },
  source: {
    github: 'amedina068/mothtrap-js',
    npm: '@mothtrap/vite',
  },
})
