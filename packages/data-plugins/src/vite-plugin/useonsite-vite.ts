import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@useonsite/vite',
  description: 'Onsite: design in your running app. The Vite plugin.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'react',
    'design',
    'claude',
    'ai',
  ],
  links: {
    github: 'https://github.com/victorfrederiknielsen/onsite',
    npm: 'https://www.npmjs.com/package/@useonsite/vite',
    website: 'https://github.com/victorfrederiknielsen/onsite#readme',
  },
  source: {
    github: 'victorfrederiknielsen/onsite',
    npm: '@useonsite/vite',
  },
})
