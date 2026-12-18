import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules',
  description: 'Temporary Vite plugin that lets a studio that works on Sanity Studio v6 run on v7 before its plugins support v7, by fixing their imports inside node_modules only, never the studio\'s own code',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'sanity',
    'sanity-io',
    'sanity-studio-plugin',
    'studio',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/sanity-io/plugins',
    npm: 'https://www.npmjs.com/package/@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules',
    website: 'https://github.com/sanity-io/plugins/tree/main/packages/@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules#readme',
  },
  source: {
    github: 'sanity-io/plugins',
    npm: '@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules',
  },
})
