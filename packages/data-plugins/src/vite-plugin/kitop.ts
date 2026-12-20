import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'kitop',
  description: 'Desktop apps from an unmodified SvelteKit app: one Vite plugin, one config file, a signed single-binary .app.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'sveltekit',
    'svelte',
    'desktop',
    'bun',
    'webview',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/beynar/kitop',
    npm: 'https://www.npmjs.com/package/kitop',
    website: 'https://kitop.beynar.workers.dev',
  },
  source: {
    github: 'beynar/kitop',
    npm: 'kitop',
  },
})
