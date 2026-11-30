import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@dxtmisha/configuration',
  description: 'Shared Vite build presets, custom Vite plugins, and TypeScript configurations for DXT UI Vue, React, and TypeScript packages',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'typescript',
    'vue',
    'react',
    'purgecss',
    'config',
    'tsconfig',
    'ui',
    'dxt',
    'build',
    'configuration',
  ],
  links: {
    github: 'https://github.com/dxtmisha/dxt-ui',
    npm: 'https://www.npmjs.com/package/@dxtmisha/configuration',
    website: 'https://github.com/dxtmisha/dxt-ui/tree/main/packages/configuration',
  },
  source: {
    github: 'dxtmisha/dxt-ui',
    npm: '@dxtmisha/configuration',
  },
})
