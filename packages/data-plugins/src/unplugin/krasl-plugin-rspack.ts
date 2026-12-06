import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@krasl/plugin-rspack',
  description: 'Import Krasl (.krasl) modules in Rspack',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'krasl',
    'rspack-plugin',
    'unplugin',
  ],
  links: {
    github: 'https://github.com/Kevin-Roa/krasl',
    npm: 'https://www.npmjs.com/package/@krasl/plugin-rspack',
    website: 'https://github.com/Kevin-Roa/krasl#readme',
  },
  source: {
    github: 'Kevin-Roa/krasl',
    npm: '@krasl/plugin-rspack',
  },
})
