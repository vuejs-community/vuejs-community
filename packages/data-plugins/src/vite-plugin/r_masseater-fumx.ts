import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@r_masseater/fumx',
  description: 'Everything for .fumx songs: read a song as a typed value, analyze its keys and chords, import it from TypeScript with Vite, edit it with a language server, convert MIDI and Ableton Live Sets with a check against the original, and a linter for musical rule',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'fumx',
    'langium',
    'language-server',
    'lint',
    'midi',
    'music',
    'music-theory',
    'parser',
    'tanstack-intent',
    'vite-plugin',
    'voicing',
  ],
  links: {
    github: 'https://github.com/masseater/fumx',
    npm: 'https://www.npmjs.com/package/@r_masseater/fumx',
    website: 'https://github.com/masseater/fumx/tree/main/libs/fumx#readme',
  },
  source: {
    github: 'masseater/fumx',
    npm: '@r_masseater/fumx',
  },
})
