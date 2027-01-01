import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@alertino/novus-production',
  description: 'Production obfuscation Vite plugin for Novus: hides JavaScript, CSS and templates',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'novus',
    'vite',
    'vite-plugin',
    'obfuscation',
    'production',
    'minify',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@alertino/novus-production',
  },
  source: {
    npm: '@alertino/novus-production',
  },
})
