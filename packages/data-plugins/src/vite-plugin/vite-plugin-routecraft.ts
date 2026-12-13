import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-routecraft',
  description: 'File-system routing for Vite and React Router Data Mode, with development-time route inspection.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'react-router',
    'file-based-routing',
    'routecraft',
  ],
  links: {
    github: 'https://github.com/alon-wu/routecraft',
    npm: 'https://www.npmjs.com/package/vite-plugin-routecraft',
    website: 'https://alon-wu.github.io/routecraft/',
  },
  source: {
    github: 'alon-wu/routecraft',
    npm: 'vite-plugin-routecraft',
  },
})
