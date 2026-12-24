import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@erbium-ui/icons',
  description: 'Icons for Erbium UI: a Vite plugin that serves any SVG folder as one sprite, and the Erbium set.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'erbium',
    'file icons',
    'hugeicons',
    'icons',
    'sprite',
    'svg',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/erbium-app/erbium-ui',
    npm: 'https://www.npmjs.com/package/@erbium-ui/icons',
    website: 'https://ui.erbium.app/docs/foundations/icons',
  },
  source: {
    github: 'erbium-app/erbium-ui',
    npm: '@erbium-ui/icons',
  },
})
