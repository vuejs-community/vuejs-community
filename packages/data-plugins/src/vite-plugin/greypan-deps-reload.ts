import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@greypan/deps-reload',
  description: 'Vite and Webpack dev-server plugin that watches local workspace or linked npm dependency builds and triggers automatic reload.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'unplugin',
    'vite',
    'vite-plugin',
    'webpack',
    'webpack-plugin',
    'monorepo',
    'hmr',
    'hot-reload',
    'live-reload',
    'dev-server',
    'dev-tools',
    'local-dependencies',
  ],
  links: {
    github: 'https://github.com/pan-Z2l0aHVi/mono',
    npm: 'https://www.npmjs.com/package/@greypan/deps-reload',
    website: 'https://greypan.com/mono/dev-kit-demo/deps-reload/getting-started',
  },
  source: {
    github: 'pan-Z2l0aHVi/mono',
    npm: '@greypan/deps-reload',
  },
})
