import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-crystal',
  description: 'Vite plugin for Crystal apps using vite-crystal. Sets up manifest builds, public/hot, template reloads, and SRI.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'crystal',
    'crystal-lang',
    'vite-crystal',
    'hmr',
    'sri',
  ],
  links: {
    github: 'https://github.com/spcbeck/vite-plugin-crystal',
    npm: 'https://www.npmjs.com/package/vite-plugin-crystal',
    website: 'https://github.com/spcbeck/vite-plugin-crystal#readme',
  },
  source: {
    github: 'spcbeck/vite-plugin-crystal',
    npm: 'vite-plugin-crystal',
  },
})
