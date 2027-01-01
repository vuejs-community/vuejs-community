import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@synclane/guard',
  description: 'Dev/CI profiler for React useSyncExternalStore de-optimizations: Vite instrumentation plugin, Sync-Fallback HUD, cross-MFE blame traces, and Vitest/Playwright assertions.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'react',
    'useSyncExternalStore',
    'profiler',
    'devtools',
    'vite-plugin',
    'microfrontends',
    'inp',
    'ci-assertions',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@synclane/guard',
  },
  source: {
    npm: '@synclane/guard',
  },
})
