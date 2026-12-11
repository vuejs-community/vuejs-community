import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'flowmap-trace',
  description: 'Vite plugin for Flowmap: watch an app\'s calls move through its flow map, on the dev server and in production.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'flowmap',
    'tracing',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/flowmap-trace',
  },
  source: {
    npm: 'flowmap-trace',
  },
})
