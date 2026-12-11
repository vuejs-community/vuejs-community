import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'viteauto-plugin-rss',
  description: 'Self-contained Vite plugin that generates RSS 2.0, Atom and JSON Feed from Markdown at build time and serves them in dev.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'viteauto',
    'rss',
    'rss-generator',
    'atom',
    'jsonfeed',
    'feed',
    'podcast',
    'markdown',
  ],
  links: {
    github: 'https://github.com/viteauto/viteauto-plugin-rss',
    npm: 'https://www.npmjs.com/package/viteauto-plugin-rss',
    website: 'https://github.com/viteauto/viteauto-plugin-rss#readme',
  },
  source: {
    github: 'viteauto/viteauto-plugin-rss',
    npm: 'viteauto-plugin-rss',
  },
})
