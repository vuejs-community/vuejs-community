import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@squeezekit/vite-plugin-squeeze-fonts',
  description: 'Vite plugin that makes web fonts smaller at build time: WOFF2, the characters a site needs first, and fallback fonts that do not move the page.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'fallback-font',
    'font',
    'font-subsetting',
    'fonts',
    'squeezekit',
    'subset',
    'unicode-range',
    'vite',
    'vite-plugin',
    'woff2',
  ],
  links: {
    github: 'https://github.com/squeezekit/vite-plugin-squeeze-fonts',
    npm: 'https://www.npmjs.com/package/@squeezekit/vite-plugin-squeeze-fonts',
    website: 'https://github.com/squeezekit/vite-plugin-squeeze-fonts#readme',
  },
  source: {
    github: 'squeezekit/vite-plugin-squeeze-fonts',
    npm: '@squeezekit/vite-plugin-squeeze-fonts',
  },
})
