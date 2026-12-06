import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@krasl/plugin-esbuild',
  description: 'Import Krasl (.krasl) modules in esbuild',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'krasl',
    'esbuild-plugin',
    'unplugin',
  ],
  links: {
    github: 'https://github.com/Kevin-Roa/krasl',
    npm: 'https://www.npmjs.com/package/@krasl/plugin-esbuild',
    website: 'https://github.com/Kevin-Roa/krasl#readme',
  },
  source: {
    github: 'Kevin-Roa/krasl',
    npm: '@krasl/plugin-esbuild',
  },
})
