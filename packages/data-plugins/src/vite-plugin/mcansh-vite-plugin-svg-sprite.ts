import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@mcansh/vite-plugin-svg-sprite',
  description: 'Vite plugin that combines imported SVGs into a single optimized sprite sheet, with each import resolving to a <use href>-ready symbol URL.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'icons',
    'sprite',
    'svg',
    'svg-sprite',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/mcansh/vite-plugin-svg-sprite',
    npm: 'https://www.npmjs.com/package/@mcansh/vite-plugin-svg-sprite',
    website: 'https://sprite.mcan.sh',
  },
  source: {
    github: 'mcansh/vite-plugin-svg-sprite',
    npm: '@mcansh/vite-plugin-svg-sprite',
  },
})
