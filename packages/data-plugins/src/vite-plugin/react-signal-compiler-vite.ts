import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@react-signal-compiler/vite',
  description: 'Vite plugin for React Signal Compiler: runs it, then React Compiler, on your components.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'react',
    'signals',
    'vite-plugin',
    'vite',
    'compiler',
    'react-compiler',
  ],
  links: {
    github: 'https://github.com/GeekyAnts/react-signal-compiler',
    npm: 'https://www.npmjs.com/package/@react-signal-compiler/vite',
    website: 'https://geekyants.github.io/react-signal-compiler/',
  },
  source: {
    github: 'GeekyAnts/react-signal-compiler',
    npm: '@react-signal-compiler/vite',
  },
})
