import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'veinwind',
  description: 'Just a test project: Tailwind CSS as one native binary, written in Blood. Not affiliated with Tailwind Labs.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'tailwindcss',
    'css',
    'vite-plugin',
    'postcss-plugin',
    'blood',
  ],
  links: {
    github: 'https://github.com/danielgtmn/veinwind',
    npm: 'https://www.npmjs.com/package/veinwind',
    website: 'https://github.com/danielgtmn/veinwind',
  },
  source: {
    github: 'danielgtmn/veinwind',
    npm: 'veinwind',
  },
})
