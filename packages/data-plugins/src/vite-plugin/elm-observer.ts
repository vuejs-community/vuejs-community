import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'elm-observer',
  description: 'Debugger for Elm apps: message history, model diff and graph, time travel with branches, and update profiling. Works with Vite and elm-live.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'elm',
    'debugger',
    'devtools',
    'time-travel',
    'mvu',
    'vite',
    'vite-plugin',
    'elm-live',
  ],
  links: {
    github: 'https://github.com/martinhnatko/elm-observer',
    npm: 'https://www.npmjs.com/package/elm-observer',
    website: 'https://github.com/martinhnatko/elm-observer#readme',
  },
  source: {
    github: 'martinhnatko/elm-observer',
    npm: 'elm-observer',
  },
})
