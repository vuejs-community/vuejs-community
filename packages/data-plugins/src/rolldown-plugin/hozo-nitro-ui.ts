import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@hozo/nitro-ui',
  description: 'Experimental: compiles Hozo components for NitroUI (nitro-ui-renderer 0.7.0). Emits no accessibility props yet.',
  icon: 'logos:rolldown-icon',
  category: 'plugin',
  types: [
    'rolldown-plugin',
  ],
  tags: [
    'nitro-ui',
    'rolldown',
    'rolldown-plugin',
    'react',
    'compiler',
  ],
  links: {
    github: 'https://github.com/iray-tno/hozo',
    npm: 'https://www.npmjs.com/package/@hozo/nitro-ui',
    website: 'https://iray-tno.github.io/hozo/',
  },
  source: {
    github: 'iray-tno/hozo',
    npm: '@hozo/nitro-ui',
  },
})
