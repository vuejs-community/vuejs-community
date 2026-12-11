import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-async-context',
  description: 'AsyncContext (TC39) for browsers via a build-time transform that keeps native await. Vite 8 plugin + polyfill; Node uses AsyncLocalStorage.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'async-context',
    'asynclocalstorage',
    'tc39',
  ],
  links: {
    github: 'https://github.com/JeremyMoeglich/vite-plugin-async-context',
    npm: 'https://www.npmjs.com/package/vite-plugin-async-context',
    website: 'https://github.com/JeremyMoeglich/vite-plugin-async-context#readme',
  },
  source: {
    github: 'JeremyMoeglich/vite-plugin-async-context',
    npm: 'vite-plugin-async-context',
  },
})
