import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@alloykit/vite',
  description: 'Drop-in post-bundle Vite plugin for AlloyKit powered by native Rust alloyc.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'alloykit',
    'vite',
    'vite-plugin',
    'alloyc',
    'compiler',
    'aot',
    'cloudflare-workers',
  ],
  links: {
    github: 'https://github.com/leostera/alloykit',
    npm: 'https://www.npmjs.com/package/@alloykit/vite',
    website: 'https://alloykit.leostera.dev',
  },
  source: {
    github: 'leostera/alloykit',
    npm: '@alloykit/vite',
  },
})
