import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@nidium/vite-plugin',
  description: 'Builds a Vite application into an application of nidium (an NML file next to its ES modules)',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'nidium',
    'vite',
    'vite-plugin',
    'vue',
    'react',
    'desktop',
  ],
  links: {
    github: 'https://github.com/nidium/Nidium',
    npm: 'https://www.npmjs.com/package/@nidium/vite-plugin',
    website: 'https://www.nidium.org',
  },
  source: {
    github: 'nidium/Nidium',
    npm: '@nidium/vite-plugin',
  },
})
