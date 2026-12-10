import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@osdk/vite-plugin-site',
  description: 'A Vite plugin with helpers for assembling Foundry sites',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/palantir/osdk-ts',
    npm: 'https://www.npmjs.com/package/@osdk/vite-plugin-site',
    website: 'https://github.com/palantir/osdk-ts#readme',
  },
  source: {
    github: 'palantir/osdk-ts',
    npm: '@osdk/vite-plugin-site',
  },
})
