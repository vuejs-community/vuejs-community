import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'frisket',
  description: 'A CSS trimmer that does not break your pages: drops the rules no file uses from any stylesheet, judging escaped, nested, and never-matching selectors, as a command or a Vite or PostCSS plugin.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'css',
    'postcss-plugin',
    'purge',
    'tree-shaking',
    'unused-css',
    'utility-classes',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/codenhub/codenhub',
    npm: 'https://www.npmjs.com/package/frisket',
    website: 'https://codenhub.dev/packages/frisket/',
  },
  source: {
    github: 'codenhub/codenhub',
    npm: 'frisket',
  },
})
