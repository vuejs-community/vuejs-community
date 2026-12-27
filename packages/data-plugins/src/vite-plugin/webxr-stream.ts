import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'webxr-stream',
  description: 'Let your computer draw a WebXR game and play it on a VR headset over Wi-Fi. Works in development and in published games.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'webxr',
    'vr',
    'streaming',
    'headset',
    'vite-plugin',
    'threejs',
    'aframe',
    'babylonjs',
  ],
  links: {
    github: 'https://github.com/tylermurry/webxr-stream',
    npm: 'https://www.npmjs.com/package/webxr-stream',
    website: 'https://github.com/tylermurry/webxr-stream#readme',
  },
  source: {
    github: 'tylermurry/webxr-stream',
    npm: 'webxr-stream',
  },
})
