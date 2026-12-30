import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@litepulse/vite',
  description: 'Zero-dependency Vite plugin and Astro integration that injects LitePulse analytics at build time',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'litepulse',
    'vite',
    'vite-plugin',
    'astro',
    'analytics',
    'telemetry',
    'pwa',
  ],
  links: {
    github: 'https://github.com/bosens-China/LitePulse',
    npm: 'https://www.npmjs.com/package/@litepulse/vite',
    website: 'https://github.com/bosens-China/LitePulse#readme',
  },
  source: {
    github: 'bosens-China/LitePulse',
    npm: '@litepulse/vite',
  },
})
