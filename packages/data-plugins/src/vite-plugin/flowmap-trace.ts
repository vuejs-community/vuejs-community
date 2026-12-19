import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'flowmap-trace',
  description: 'Flowmap for Next.js and Vite apps: watch an app\'s calls move through its flow map, on your computer and in production.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'nextjs',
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
