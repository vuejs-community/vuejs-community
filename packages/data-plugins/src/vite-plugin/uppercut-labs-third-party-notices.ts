import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@uppercut-labs/third-party-notices',
  description: 'Write the third-party notices file an app ships from the npm packages in its bundle, its Rust crates and hand-written entries, and fail when the committed file is out of date.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'licenses',
    'notices',
    'third-party-notices',
    'vite-plugin',
    'cargo',
  ],
  links: {
    github: 'https://github.com/uppercut-labs/js-kit',
    npm: 'https://www.npmjs.com/package/@uppercut-labs/third-party-notices',
    website: 'https://github.com/uppercut-labs/js-kit/tree/main/packages/third-party-notices#readme',
  },
  source: {
    github: 'uppercut-labs/js-kit',
    npm: '@uppercut-labs/third-party-notices',
  },
})
