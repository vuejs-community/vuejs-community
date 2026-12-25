import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@tactiql/vite-plugin',
  description: 'Vite plugin that compiles tactiql selections into GraphQL operations',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'graphql',
    'urql',
    'typescript',
    'compiler',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/JoviDeCroock/NoGQL',
    npm: 'https://www.npmjs.com/package/@tactiql/vite-plugin',
    website: 'https://github.com/JoviDeCroock/NoGQL#readme',
  },
  source: {
    github: 'JoviDeCroock/NoGQL',
    npm: '@tactiql/vite-plugin',
  },
})
