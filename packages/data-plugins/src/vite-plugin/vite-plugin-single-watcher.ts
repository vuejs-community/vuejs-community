import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-single-watcher',
  description: 'Replaces the thousands of file watchers the Vite dev server opens on Windows with a single recursive one',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'watch',
    'watcher',
    'chokidar',
    'windows',
    'hmr',
    'cpu',
  ],
  links: {
    github: 'https://github.com/harold4/vite-plugin-single-watcher',
    npm: 'https://www.npmjs.com/package/vite-plugin-single-watcher',
    website: 'https://github.com/harold4/vite-plugin-single-watcher#readme',
  },
  source: {
    github: 'harold4/vite-plugin-single-watcher',
    npm: 'vite-plugin-single-watcher',
  },
})
