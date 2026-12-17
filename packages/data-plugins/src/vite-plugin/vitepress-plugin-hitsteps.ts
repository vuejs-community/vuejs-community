import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vitepress-plugin-hitsteps',
  description: 'Hitsteps web analytics plugin for VitePress. Adds the Hitsteps tracking loader (SPA-aware) to every page with one option.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vitepress',
    'vitepress-plugin',
    'vite-plugin',
    'analytics',
    'hitsteps',
    'tracking',
    'web-analytics',
  ],
  links: {
    github: 'https://github.com/Hitsteps/vitepress-plugin-hitsteps',
    npm: 'https://www.npmjs.com/package/vitepress-plugin-hitsteps',
    website: 'https://github.com/Hitsteps/vitepress-plugin-hitsteps#readme',
  },
  source: {
    github: 'Hitsteps/vitepress-plugin-hitsteps',
    npm: 'vitepress-plugin-hitsteps',
  },
})
