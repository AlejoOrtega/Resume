import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Build token: short commit SHA + UTC timestamp. Changes on every build/deploy.
declare const process: { env: Record<string, string | undefined> }
const sha = process.env.GITHUB_SHA?.slice(0, 7) ?? 'local'
const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')
const buildId = `${sha}-${stamp}`

// Emits version.json next to index.html so the running app can detect a newer deploy.
const versionFile = (): Plugin => ({
  name: 'version-file',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: buildId }) })
  },
})

export default defineConfig({
  plugins: [react(), versionFile()],
  base: './',
  define: { __BUILD_ID__: JSON.stringify(buildId) },
})
