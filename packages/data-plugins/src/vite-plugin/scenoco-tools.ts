import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@scenoco/tools',
  description: 'SceNoCo\'s renderer-neutral tools: the scene check (a .tsx scene only declares), the Vite plugin each renderer\'s preset wraps, and the read/edit layer the editor uses on scene files.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'scenoco',
    'game-engine',
    'game-framework',
    'gamedev',
    'web-game',
    'typescript',
    'unity',
    'tsx',
    'vite-plugin',
    'cli',
    'lint',
  ],
  links: {
    github: 'https://github.com/RomaRogov/scenoco-kernel',
    npm: 'https://www.npmjs.com/package/@scenoco/tools',
    website: 'https://github.com/RomaRogov/scenoco-kernel/tree/main/packages/tools#readme',
  },
  source: {
    github: 'RomaRogov/scenoco-kernel',
    npm: '@scenoco/tools',
  },
})
