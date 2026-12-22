import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-agent-cred-guard',
  description: 'Zero-dependency CLI and Vite plugin to detect CVE-2026-140097, unsafe --host/allowedHosts exposure, and _sw_rpc AI-agent credential theft backdoors.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'security',
    'cve-2026-140097',
    'sw_rpc',
    'claude-code',
    'codex',
    'ai-agent-security',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/ysskrishna/vite-agent-cred-guard',
    npm: 'https://www.npmjs.com/package/vite-agent-cred-guard',
    website: 'https://github.com/ysskrishna/vite-agent-cred-guard#readme',
  },
  source: {
    github: 'ysskrishna/vite-agent-cred-guard',
    npm: 'vite-agent-cred-guard',
  },
})
