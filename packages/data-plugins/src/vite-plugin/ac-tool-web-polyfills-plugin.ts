import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ac-tool/web-polyfills-plugin',
  description: 'Installs @ac-kit/web-polyfills in an application or a command line built with Vite, Rollup, Rolldown or esbuild: only what its targets lack.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'esbuild-plugin',
    'polyfill',
    'rolldown-plugin',
    'rollup-plugin',
    'vite-plugin',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@ac-tool/web-polyfills-plugin',
    website: 'https://anthochamp.pages.grenadine.io/node-essentials/tool/',
  },
  source: {
    npm: '@ac-tool/web-polyfills-plugin',
  },
})
