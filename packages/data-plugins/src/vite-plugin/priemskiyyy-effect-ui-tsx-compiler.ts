import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@priemskiyyy/effect-ui-tsx-compiler',
  description: 'Generates the module that assembles an effect-ui-tsx feature from its model, controller and view.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'compiler',
    'effect',
    'effect-ui',
    'esbuild-plugin',
    'tsx',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/priemskiyyy/effect-ui-tsx',
    npm: 'https://www.npmjs.com/package/@priemskiyyy/effect-ui-tsx-compiler',
    website: 'https://github.com/priemskiyyy/effect-ui-tsx/tree/main/packages/compiler#readme',
  },
  source: {
    github: 'priemskiyyy/effect-ui-tsx',
    npm: '@priemskiyyy/effect-ui-tsx-compiler',
  },
})
