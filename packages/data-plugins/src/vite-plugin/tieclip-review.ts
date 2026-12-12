import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@tieclip/review',
  description: 'Comments and drawings on a live page, saved as files your coding agent reads, acts on and answers. Works with Vite, Next.js, webpack or static files.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'review',
    'feedback',
    'comments',
    'annotation',
    'design-review',
    'vite-plugin',
    'agent',
    'claude',
    'codex',
    'cursor',
    'llm',
  ],
  links: {
    github: 'https://github.com/NeueHaus/tieclip-review',
    npm: 'https://www.npmjs.com/package/@tieclip/review',
    website: 'https://tieclip.ai/tools/review',
  },
  source: {
    github: 'NeueHaus/tieclip-review',
    npm: '@tieclip/review',
  },
})
