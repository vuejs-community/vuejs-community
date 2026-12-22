import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@nowind-ui/tools',
  description: 'Nowind\'s tools: the purge (nowind-purge), the lint for HTML, JSX and TSX (nowind-lint), one command for both with a lookup of any class, recipe or token (nowind), and the Vite and PostCSS plugins that purge Nowind\'s stylesheet in a build. Agents: start at',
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
    website: 'https://kimgranlund.github.io/nowind/',
  },
  source: {
    github: 'kimgranlund/nowind',
    npm: '@nowind-ui/tools',
  },
})
