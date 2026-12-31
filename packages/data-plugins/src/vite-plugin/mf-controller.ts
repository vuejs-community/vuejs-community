import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'mf-controller',
  description: 'Vite plugin and local CLI for switching native import maps and managing microfrontend dev servers.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'microfrontends',
    'import-maps',
    'vite-plugin',
    'single-spa',
    'devtools',
  ],
  links: {
    github: 'https://github.com/lencys/mf-controller',
    npm: 'https://www.npmjs.com/package/mf-controller',
    website: 'https://github.com/lencys/mf-controller#readme',
  },
  source: {
    github: 'lencys/mf-controller',
    npm: 'mf-controller',
  },
})
