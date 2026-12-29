import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-stable-port',
  description: 'Every project gets its own Vite port, the same one every time',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'port',
    'dev-server',
    'worktree',
  ],
  links: {
    github: 'https://github.com/Xevion/vite-plugin-stable-port',
    npm: 'https://www.npmjs.com/package/vite-plugin-stable-port',
    website: 'https://github.com/Xevion/vite-plugin-stable-port#readme',
  },
  source: {
    github: 'Xevion/vite-plugin-stable-port',
    npm: 'vite-plugin-stable-port',
  },
})
