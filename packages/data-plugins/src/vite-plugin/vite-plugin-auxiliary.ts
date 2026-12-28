import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-auxiliary',
  description: 'A local-first CMS for Vite sites. Edit Markdown and JSON on the page, in your files or with the aux CLI.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'cms',
    'local-first',
    'markdown',
    'json',
  ],
  links: {
    github: 'https://github.com/kerns/auxiliary',
    npm: 'https://www.npmjs.com/package/vite-plugin-auxiliary',
    website: 'https://github.com/kerns/auxiliary#readme',
  },
  source: {
    github: 'kerns/auxiliary',
    npm: 'vite-plugin-auxiliary',
  },
})
