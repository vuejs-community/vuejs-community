import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@forkscript/content-mapper',
  description: 'TypeScript 7.1 content mapper and runtime loaders for ForkScript .fork guest programs',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'forkscript',
    'typescript',
    'content-mapper',
    'language-service',
    'bun-plugin',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/sbking/forkscript',
    npm: 'https://www.npmjs.com/package/@forkscript/content-mapper',
    website: 'https://github.com/sbking/forkscript/tree/master/packages/content-mapper',
  },
  source: {
    github: 'sbking/forkscript',
    npm: '@forkscript/content-mapper',
  },
})
