import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'scry-client',
  description: 'A TypeScript client for Scry: typed queries against generated models, sent as the wire request the C# client sends.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'scry',
    'linq',
    'query',
    'ef-core',
    'typescript',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/Papyrine/Scry',
    npm: 'https://www.npmjs.com/package/scry-client',
    website: 'https://github.com/Papyrine/Scry/blob/main/docs/typescript.md',
  },
  source: {
    github: 'Papyrine/Scry',
    npm: 'scry-client',
  },
})
