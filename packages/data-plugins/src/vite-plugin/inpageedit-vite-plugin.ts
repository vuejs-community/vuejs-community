import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@inpageedit/vite-plugin',
  description: 'Develop and build InPageEdit plugins with Vite: per-plugin HMR on a live wiki and store-ready output',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'inpageedit',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/inpageedit/inpageedit-next',
    npm: 'https://www.npmjs.com/package/@inpageedit/vite-plugin',
    website: 'https://github.com/inpageedit/inpageedit-next/tree/master/packages/vite-plugin',
  },
  source: {
    github: 'inpageedit/inpageedit-next',
    npm: '@inpageedit/vite-plugin',
  },
})
