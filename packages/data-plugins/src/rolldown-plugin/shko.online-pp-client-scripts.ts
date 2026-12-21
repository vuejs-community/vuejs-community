import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@shko.online/pp-client-scripts',
  description: 'Rolldown plugin that builds Power Platform client scripts (form events and ribbon commands) from TypeScript, with a global namespace per folder.',
  icon: 'logos:rolldown-icon',
  category: 'plugin',
  types: [
    'rolldown-plugin',
  ],
  tags: [
    'rolldown-plugin',
    'power-platform',
    'dataverse',
    'dynamics-365',
    'model-driven-apps',
    'web-resources',
    'made-in-albania',
  ],
  links: {
    github: 'https://github.com/Shko-Online/pp-client-scripts',
    npm: 'https://www.npmjs.com/package/@shko.online/pp-client-scripts',
    website: 'https://github.com/Shko-Online/pp-client-scripts#readme',
  },
  source: {
    github: 'Shko-Online/pp-client-scripts',
    npm: '@shko.online/pp-client-scripts',
  },
})
