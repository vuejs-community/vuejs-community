import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'img-auto-parallax-build',
  description: 'Build-time tools for img-auto-parallax: precompile depth maps with a Node API, a CLI and a Vite plugin',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'img-auto-parallax',
    'depth',
    'depth-map',
    'depth-estimation',
    'cli',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/antfu/img-auto-parallax',
    npm: 'https://www.npmjs.com/package/img-auto-parallax-build',
    website: 'https://img-auto-parallax.vercel.app',
  },
  source: {
    github: 'antfu/img-auto-parallax',
    npm: 'img-auto-parallax-build',
  },
})
