import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@sobagu/compiler',
  description: 'Build-time CSS for Sobagu CSS: one plugin for Vite, Rollup, webpack, esbuild and Rspack',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'webpack-plugin',
    'rollup-plugin',
    'esbuild-plugin',
    'rspack',
    'css',
    'zero-runtime',
    'atomic-css',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@sobagu/compiler',
    website: 'https://sobagucss.com',
  },
  source: {
    npm: '@sobagu/compiler',
  },
})
