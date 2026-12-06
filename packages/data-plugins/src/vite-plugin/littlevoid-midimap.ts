import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@littlevoid/midimap',
  description: 'MIDI controller mapping for web apps: the Python core in Pyodide, Web MIDI, a panel, adapters for DialKit, lil-gui and Tweakpane',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'midi',
    'web-midi',
    'midi-controller',
    'midi-mapping',
    'launch-control-xl',
    'pyodide',
    'vite-plugin',
    'lil-gui',
    'tweakpane',
    'dialkit',
  ],
  links: {
    github: 'https://github.com/littlevoid-io/midimap',
    npm: 'https://www.npmjs.com/package/@littlevoid/midimap',
    website: 'https://github.com/littlevoid-io/midimap/tree/main/web#readme',
  },
  source: {
    github: 'littlevoid-io/midimap',
    npm: '@littlevoid/midimap',
  },
})
