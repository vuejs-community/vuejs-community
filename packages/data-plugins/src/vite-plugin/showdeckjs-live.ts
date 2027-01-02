import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@showdeckjs/live',
  description: 'Live editing: the CodeMirror editor, the runner runtime (sucrase, es-module-lexer) and share links.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'showdeck',
    'storybook',
    'storybook-alternative',
    'component-library',
    'documentation',
    'design-system',
    'vite',
    'vite-plugin',
    'live-editing',
    'codemirror',
  ],
  links: {
    github: 'https://github.com/TalChenBE/showdeck',
    npm: 'https://www.npmjs.com/package/@showdeckjs/live',
    website: 'https://talchenbe.github.io/showdeck/',
  },
  source: {
    github: 'TalChenBE/showdeck',
    npm: '@showdeckjs/live',
  },
})
