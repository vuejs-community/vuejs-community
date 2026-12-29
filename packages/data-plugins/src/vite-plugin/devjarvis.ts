import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'devjarvis',
  description: 'Point at anything in your running app, say what should change, and Claude Code edits the source while you watch.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'claude-code',
    'vite-plugin',
    'vite',
    'nextjs',
    'react',
    'voice',
    'devtools',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/devjarvis',
  },
  source: {
    npm: 'devjarvis',
  },
})
