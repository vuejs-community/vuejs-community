import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'shibomi',
  description: 'Renames the local variables of minified JavaScript so that it compresses smaller with gzip or Brotli. CLI, library, and a Vite / Rollup / Rolldown plugin.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'minify',
    'minifier',
    'mangle',
    'gzip',
    'brotli',
    'compression',
    'bundle-size',
    'vite-plugin',
    'rollup-plugin',
    'rolldown-plugin',
  ],
  links: {
    github: 'https://github.com/uhyo/shibomi',
    npm: 'https://www.npmjs.com/package/shibomi',
    website: 'https://github.com/uhyo/shibomi#readme',
  },
  source: {
    github: 'uhyo/shibomi',
    npm: 'shibomi',
  },
})
