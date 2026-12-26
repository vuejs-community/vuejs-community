import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ohos-ports/rollup-plugin-bpmnlint',
  description: 'Convert bpmnlint config files to consumable modules',
  icon: 'logos:rollupjs',
  category: 'plugin',
  types: [
    'rollup-plugin',
  ],
  tags: [
    'bpmnlint',
    'browser-pack',
    'rollup-plugin',
  ],
  links: {
    github: 'https://github.com/ohos-ports/ohos-ports',
    npm: 'https://www.npmjs.com/package/@ohos-ports/rollup-plugin-bpmnlint',
    website: 'https://github.com/ohos-ports/ohos-ports#readme',
  },
  source: {
    github: 'ohos-ports/ohos-ports',
    npm: '@ohos-ports/rollup-plugin-bpmnlint',
  },
})
