import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ohos-npm-ports/rsvelte-vite-plugin-svelte-native',
  description: 'NAPI bindings to the rsvelte compiler — used by the @rsvelte vite-plugin-svelte shim',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'svelte',
    'vite',
    'vite-plugin',
    'rust',
    'napi',
  ],
  links: {
    github: 'https://github.com/ohos-node/ohos-npm-ports',
    npm: 'https://www.npmjs.com/package/@ohos-npm-ports/rsvelte-vite-plugin-svelte-native',
    website: 'https://github.com/baseballyama/rsvelte/tree/main/apps/npm/vite-plugin-svelte-native#readme',
  },
  source: {
    github: 'ohos-node/ohos-npm-ports',
    npm: '@ohos-npm-ports/rsvelte-vite-plugin-svelte-native',
  },
})
