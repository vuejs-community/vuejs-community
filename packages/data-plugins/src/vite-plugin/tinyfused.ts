import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'tinyfused',
  description: 'One line in your build or runtime config routes imports of @huggingface/transformers, kokoro-js, parakeet.js and @mintplex-labs/piper-tts-web to their installed @tinyfused/* drop-ins, with zero changes to application code. Vite, Rollup, esbuild, webpack /',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'tinyfused',
    'transformers.js',
    'webgpu',
    'vite-plugin',
    'esbuild-plugin',
    'rollup-plugin',
    'webpack-plugin',
    'nextjs',
    'bun',
    'import-map',
    'drop-in',
  ],
  links: {
    github: 'https://github.com/tinyfused/tinyfused',
    npm: 'https://www.npmjs.com/package/tinyfused',
    website: 'https://github.com/tinyfused/tinyfused#readme',
  },
  source: {
    github: 'tinyfused/tinyfused',
    npm: 'tinyfused',
  },
})
