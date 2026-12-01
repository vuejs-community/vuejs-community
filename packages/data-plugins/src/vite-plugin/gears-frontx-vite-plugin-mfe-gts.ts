import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@gears-frontx/vite-plugin-mfe-gts',
  description: 'Type-system-dependent Vite plugin for a FrontX MFE build. Derives the shared set via @gears-frontx/unit-producer\'s SharedSetResolver, externalizes it by root package name, mints shared units, enriches the federation manifest into the closed served manifes',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'frontx',
    'microfrontend',
    'shared-dependencies',
    'gts',
    'vite-plugin',
    'typescript',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@gears-frontx/vite-plugin-mfe-gts',
  },
  source: {
    npm: '@gears-frontx/vite-plugin-mfe-gts',
  },
})
