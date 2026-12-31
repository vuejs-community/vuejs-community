import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@birchseek/vite-plugin',
  description: 'Checks the SEO of each prerendered page after vite build and writes llms.txt, for VitePress, SvelteKit and other static sites.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'vite',
    'vitepress',
    'sveltekit',
    'llms-txt',
    'seo',
    'meta-tags',
    'meta-description',
    'broken-links',
    'alt-text',
  ],
  links: {
    github: 'https://github.com/birchseek/integrations',
    npm: 'https://www.npmjs.com/package/@birchseek/vite-plugin',
    website: 'https://birchseek.com',
  },
  source: {
    github: 'birchseek/integrations',
    npm: '@birchseek/vite-plugin',
  },
})
