import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@nowind-ui/tools',
  description: 'Look up classes and tokens or lint HTML, JSX and TSX with the CLI. Remove unused Nowind CSS with the CLI, Vite or PostCSS. Agents can start with llms.txt.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'css',
    'purge',
    'lint',
    'vite-plugin',
    'postcss-plugin',
    'nowind',
  ],
  links: {
    github: 'https://github.com/kimgranlund/nowind',
    npm: 'https://www.npmjs.com/package/@nowind-ui/tools',
    website: 'https://nowind.nonoun.io/',
  },
  source: {
    github: 'kimgranlund/nowind',
    npm: '@nowind-ui/tools',
  },
})
