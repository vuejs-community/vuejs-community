import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'frisket',
  description: 'Finds the classes a project\'s files name and writes only the CSS they need, from the packages and stylesheets it is given, as a command or a Vite or PostCSS plugin.',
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
