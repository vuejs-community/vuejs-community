import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@neon/vite',
  description: 'Vite plugin that serves the Neon Functions in neon.ts during development and calls them from the browser.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'neon',
    'vite',
    'vite-plugin',
    'functions',
    'effect',
  ],
  links: {
    github: 'https://github.com/neondatabase/neon-pkgs',
    npm: 'https://www.npmjs.com/package/@neon/vite',
    website: 'https://github.com/neondatabase/neon-pkgs/tree/main/packages/vite#readme',
  },
  source: {
    github: 'neondatabase/neon-pkgs',
    npm: '@neon/vite',
  },
})
