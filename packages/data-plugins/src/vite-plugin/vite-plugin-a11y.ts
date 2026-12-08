import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-a11y',
  description: 'Real-time accessibility feedback for any Vite app, right inside Vite DevTools. Powered by axe-core.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'a11y',
    'accessibility',
    'axe-core',
    'devtools',
    'vite',
    'vite-devtools',
    'vite-plugin',
    'wcag',
  ],
  links: {
    github: 'https://github.com/timdamen/vite-plugin-a11y',
    npm: 'https://www.npmjs.com/package/vite-plugin-a11y',
    website: 'https://github.com/timdamen/vite-plugin-a11y#readme',
  },
  source: {
    github: 'timdamen/vite-plugin-a11y',
    npm: 'vite-plugin-a11y',
  },
})
