import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@runic-artifex/vite-plugin-rax',
  description: 'Vite 8 development and DevTools integration for Runic Artifex applications',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'runic-artifex',
    'rax',
    'vite',
    'vite-plugin',
    'devtools',
  ],
  links: {
    github: 'https://github.com/Runic-Artifex/sdk',
    npm: 'https://www.npmjs.com/package/@runic-artifex/vite-plugin-rax',
    website: 'https://github.com/Runic-Artifex/sdk/tree/v0.25.0/packages/web/vite-plugin-rax#readme',
  },
  source: {
    github: 'Runic-Artifex/sdk',
    npm: '@runic-artifex/vite-plugin-rax',
  },
})
