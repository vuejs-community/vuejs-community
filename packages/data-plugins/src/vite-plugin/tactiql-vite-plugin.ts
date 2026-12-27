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
    github: 'https://github.com/JoviDeCroock/TactiQL',
    npm: 'https://www.npmjs.com/package/@tactiql/vite-plugin',
    website: 'https://github.com/JoviDeCroock/TactiQL#readme',
  },
  source: {
    github: 'JoviDeCroock/TactiQL',
    npm: '@tactiql/vite-plugin',
  },
})
