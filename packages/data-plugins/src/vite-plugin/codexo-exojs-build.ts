import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@codexo/exojs-build',
  description: 'Build-time tooling for ExoJS: ExoPack asset discovery, cooking, packaging and inspection; typed asset definitions and imports; and Vite/Rollup shader, AudioWorklet and Web Worker plugins.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'audioworklet',
    'glsl',
    'rollup-plugin',
    'vite-plugin',
    'web-worker',
    'wgsl',
    'worklet',
  ],
  links: {
    github: 'https://github.com/Exoridus/ExoJS',
    npm: 'https://www.npmjs.com/package/@codexo/exojs-build',
    website: 'https://github.com/Exoridus/ExoJS',
  },
  source: {
    github: 'Exoridus/ExoJS',
    npm: '@codexo/exojs-build',
  },
  stats: {
    stars: 1,
    downloads: {
      monthly: 122,
      weekly: 5,
    },
  },
})
