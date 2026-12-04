import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@fibrae/semi-vite-plugin',
  description: 'Vite plugin of Semi Design Next: supports server-rendering hosts, replaces the CSS class prefix, controls the CSS cascade layer and removes style imports.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'ssr',
    'react-router',
    'solidstart',
    'sveltekit',
    'css-layer',
    'semi-design',
    'semi-design-next',
  ],
  links: {
    github: 'https://github.com/smile-alive/semi-design-next',
    npm: 'https://www.npmjs.com/package/@fibrae/semi-vite-plugin',
    website: 'https://semi-design-next.pages.dev',
  },
  source: {
    github: 'smile-alive/semi-design-next',
    npm: '@fibrae/semi-vite-plugin',
  },
})
