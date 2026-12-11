import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@basswood/fiddle',
  description: 'Fiddle from your app and your terminal: the Vite plugin and the toolbar for your running app, mocks for prototypes, and the `fiddle` CLI that publishes folders, files and prototypes to Fiddle.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'fiddle',
    'review',
    'comments',
    'publish',
    'prototype',
    'vite-plugin',
    'react',
    'msw',
  ],
  links: {
    github: 'https://github.com/nicmeriano/nickmeriano.com',
    npm: 'https://www.npmjs.com/package/@basswood/fiddle',
    website: 'https://docs.fiddle.fyi/cli',
  },
  source: {
    github: 'nicmeriano/nickmeriano.com',
    npm: '@basswood/fiddle',
  },
})
