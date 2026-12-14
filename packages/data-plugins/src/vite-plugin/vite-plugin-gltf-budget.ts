import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-gltf-budget',
  description: 'Vite plugin that checks .gltf/.glb 3D assets against gltf-budget performance budgets during build and dev.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'gltf',
    'glb',
    'gltf-budget',
    'threejs',
    '3d',
    'webgl',
    'performance',
    'budget',
    'ci',
  ],
  links: {
    github: 'https://github.com/rasmis1235/vite-plugin-gltf-budget',
    npm: 'https://www.npmjs.com/package/vite-plugin-gltf-budget',
    website: 'https://github.com/rasmis1235/vite-plugin-gltf-budget#readme',
  },
  source: {
    github: 'rasmis1235/vite-plugin-gltf-budget',
    npm: 'vite-plugin-gltf-budget',
  },
})
