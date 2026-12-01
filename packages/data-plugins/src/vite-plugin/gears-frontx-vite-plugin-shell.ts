import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@gears-frontx/vite-plugin-shell',
  description: 'Generic, framework- and type-system-agnostic Vite plugin for a host build — emits the host\'s shared-dependency units and fetch lists into the host\'s own dist via @gears-frontx/unit-producer, generates an inline import map so the shell boots natively, and ',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'frontx',
    'microfrontend',
    'shared-dependencies',
    'vite-plugin',
    'typescript',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@gears-frontx/vite-plugin-shell',
  },
  source: {
    npm: '@gears-frontx/vite-plugin-shell',
  },
})
