import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-solidraw',
  description: 'Vite plugin: edit Solid JSX visually on a tldraw canvas, with two-way source sync.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'solidjs',
    'tldraw',
    'canvas',
  ],
  links: {
    github: 'https://github.com/armedi/solidraw',
    npm: 'https://www.npmjs.com/package/vite-plugin-solidraw',
    website: 'https://github.com/armedi/solidraw#readme',
  },
  source: {
    github: 'armedi/solidraw',
    npm: 'vite-plugin-solidraw',
  },
})
