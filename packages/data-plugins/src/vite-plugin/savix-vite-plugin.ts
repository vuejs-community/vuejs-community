import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@savix/vite-plugin',
  description: 'Vite plugin for Savix single-file components (.savix)',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'savix',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/FarukSavur/savix-framework',
    npm: 'https://www.npmjs.com/package/@savix/vite-plugin',
    website: 'https://github.com/FarukSavur/savix-framework#readme',
  },
  source: {
    github: 'FarukSavur/savix-framework',
    npm: '@savix/vite-plugin',
  },
})
