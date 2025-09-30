import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'orrx46qx',
    dataset: 'production',
  },
  deployment: {
    appId: 'z1a6wl7nh5amzipqu5tgq4du',
    autoUpdates: true,
  },
})
