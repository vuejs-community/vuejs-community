import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-tailnet',
  description: 'Vite dev servers reachable over Tailscale, with no --host and no allowedHosts',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'tailscale',
    'tailnet',
    'magicdns',
  ],
  links: {
    github: 'https://github.com/Xevion/vite-plugin-tailnet',
    npm: 'https://www.npmjs.com/package/vite-plugin-tailnet',
    website: 'https://github.com/Xevion/vite-plugin-tailnet#readme',
  },
  source: {
    github: 'Xevion/vite-plugin-tailnet',
    npm: 'vite-plugin-tailnet',
  },
})
