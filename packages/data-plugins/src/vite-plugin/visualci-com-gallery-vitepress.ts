import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@visualci-com/gallery-vitepress',
  description: 'A VitePress (Vite and Vue) plugin and component for a screenshots page from VisualCI\'s public gallery: the manifest is read when the site builds, the gallery rendered into each page\'s HTML and hydrated by @visualci-com/gallery.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'gallery',
    'screenshots',
    'visualci',
    'vite-plugin',
    'vitepress',
    'vue',
  ],
  links: {
    github: 'https://github.com/DocSpring/visualci',
    npm: 'https://www.npmjs.com/package/@visualci-com/gallery-vitepress',
    website: 'https://visualci.com/docs/gallery/vitepress/',
  },
  source: {
    github: 'DocSpring/visualci',
    npm: '@visualci-com/gallery-vitepress',
  },
})
