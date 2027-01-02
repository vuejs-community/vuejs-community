import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@showdeckjs/app',
  description: 'The site shell (prebuilt, with its own React) and the preview document.',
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
  ],
  links: {
    github: 'https://github.com/TalChenBE/showdeck',
    npm: 'https://www.npmjs.com/package/@showdeckjs/app',
    website: 'https://talchenbe.github.io/showdeck/',
  },
  source: {
    github: 'TalChenBE/showdeck',
    npm: '@showdeckjs/app',
  },
})
