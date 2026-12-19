import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ritualdev-lab/vite-plugin-poly',
  description: 'Vite plugin powered by @ritualdev-lab/poly for build-time polyglot CycloneDX/SPDX SBOM emission, OSV CVE gates, and SPDX license compliance.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'poly',
    'sbom',
    'cyclonedx',
    'spdx',
    'osv',
    'cve',
    'license-audit',
    'polyglot',
    'supply-chain',
  ],
  links: {
    github: 'https://github.com/RitualDev-Lab/vite-plugin-poly',
    npm: 'https://www.npmjs.com/package/@ritualdev-lab/vite-plugin-poly',
    website: 'https://poly.ritualdev.in',
  },
  source: {
    github: 'RitualDev-Lab/vite-plugin-poly',
    npm: '@ritualdev-lab/vite-plugin-poly',
  },
})
