import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@tunnelite/vite-plugin',
  description: 'Start a Tunnelite tunnel for the Vite dev server and print its public URL.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'tunnelite',
  ],
  links: {
    github: 'https://github.com/cristipufu/tunnelite',
    npm: 'https://www.npmjs.com/package/@tunnelite/vite-plugin',
    website: 'https://tunnelite.com',
  },
  source: {
    github: 'cristipufu/tunnelite',
    npm: '@tunnelite/vite-plugin',
  },
})
