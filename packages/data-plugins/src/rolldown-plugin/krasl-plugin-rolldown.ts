import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@krasl/plugin-rolldown',
  description: 'Import Krasl (.krasl) modules in Rolldown',
  icon: 'logos:rolldown-icon',
  category: 'plugin',
  types: [
    'rolldown-plugin',
  ],
  tags: [
    'krasl',
    'rolldown-plugin',
    'unplugin',
  ],
  links: {
    github: 'https://github.com/Kevin-Roa/krasl',
    npm: 'https://www.npmjs.com/package/@krasl/plugin-rolldown',
    website: 'https://github.com/Kevin-Roa/krasl#readme',
  },
  source: {
    github: 'Kevin-Roa/krasl',
    npm: '@krasl/plugin-rolldown',
  },
})
