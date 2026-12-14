import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@alloykit/rolldown',
  description: 'Drop-in post-bundle Rolldown plugin for AlloyKit powered by native Rust alloyc.',
  icon: 'logos:rollupjs',
  category: 'plugin',
  types: [
    'rollup-plugin',
  ],
  tags: [
    'alloykit',
    'rolldown',
    'rolldown-plugin',
    'rollup-plugin',
    'alloyc',
    'compiler',
    'aot',
    'cloudflare-workers',
  ],
  links: {
    github: 'https://github.com/leostera/alloykit',
    npm: 'https://www.npmjs.com/package/@alloykit/rolldown',
    website: 'https://alloykit.leostera.dev',
  },
  source: {
    github: 'leostera/alloykit',
    npm: '@alloykit/rolldown',
  },
})
