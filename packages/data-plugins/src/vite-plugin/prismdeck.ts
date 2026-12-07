import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'prismdeck',
  description: 'Spatial presentation decks from Markdown, drawn with WebGPU and HTML in Canvas',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'deck',
    'html-in-canvas',
    'markdown',
    'presentation',
    'slides',
    'vite',
    'vite-plugin',
    'webgpu',
  ],
  links: {
    github: 'https://github.com/seijikohara/prismdeck',
    npm: 'https://www.npmjs.com/package/prismdeck',
    website: 'https://github.com/seijikohara/prismdeck#readme',
  },
  source: {
    github: 'seijikohara/prismdeck',
    npm: 'prismdeck',
  },
})
