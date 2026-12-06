import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@krasl/plugin-vite',
  description: 'Import Krasl (.krasl) modules in Vite',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'krasl',
    'vite-plugin',
    'unplugin',
  ],
  links: {
    github: 'https://github.com/Kevin-Roa/krasl',
    npm: 'https://www.npmjs.com/package/@krasl/plugin-vite',
    website: 'https://github.com/Kevin-Roa/krasl#readme',
  },
  source: {
    github: 'Kevin-Roa/krasl',
    npm: '@krasl/plugin-vite',
  },
})
