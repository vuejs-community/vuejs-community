import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@playzip/vite-plugin',
  description: 'Vite plugin for Phase Two games with content-addressed builds and a standalone HTML deployment launcher.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'content-addressed',
    'browser-games',
    'phase-two',
  ],
  links: {
    github: 'https://github.com/cfclaw/p2-freestyle-mp',
    npm: 'https://www.npmjs.com/package/@playzip/vite-plugin',
    website: 'https://play.zip',
  },
  source: {
    github: 'cfclaw/p2-freestyle-mp',
    npm: '@playzip/vite-plugin',
  },
})
