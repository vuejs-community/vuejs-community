import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@krasl/plugin-farm',
  description: 'Import Krasl (.krasl) modules in Farm',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'krasl',
    'farm-plugin',
    'unplugin',
  ],
  links: {
    github: 'https://github.com/Kevin-Roa/krasl',
    npm: 'https://www.npmjs.com/package/@krasl/plugin-farm',
    website: 'https://github.com/Kevin-Roa/krasl#readme',
  },
  source: {
    github: 'Kevin-Roa/krasl',
    npm: '@krasl/plugin-farm',
  },
})
