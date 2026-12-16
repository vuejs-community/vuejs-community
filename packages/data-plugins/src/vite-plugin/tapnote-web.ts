import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@tapnote/web',
  description: 'tapnote for web apps: Alt + right-click any element in your dev server to leave a note for your AI coding agent. Vite plugin, Next.js helper and a Babel plugin for source locations.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'tapnote',
    'vite-plugin',
    'nextjs',
    'babel-plugin',
    'react',
    'vue',
    'svelte',
    'ai',
  ],
  links: {
    github: 'https://github.com/jeromeestebanofficial/tapnote',
    npm: 'https://www.npmjs.com/package/@tapnote/web',
    website: 'https://github.com/jeromeestebanofficial/tapnote/tree/main/packages/adapter-web#readme',
  },
  source: {
    github: 'jeromeestebanofficial/tapnote',
    npm: '@tapnote/web',
  },
})
