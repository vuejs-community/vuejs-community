import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@greypan/deps-reload',
  description: 'A Plugin that watches dist folder for changes and reloads the page',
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
    'live-reload',
    'dev-server',
    'watch',
  ],
  links: {
    github: 'https://github.com/pan-Z2l0aHVi/mono',
    npm: 'https://www.npmjs.com/package/@greypan/deps-reload',
    website: 'https://pan-z2l0ahvi.github.io/mono/dev-kit-demo/deps-reload/getting-started',
  },
  source: {
    github: 'pan-Z2l0aHVi/mono',
    npm: '@greypan/deps-reload',
  },
})
