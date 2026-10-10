import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const appDir = dirname(fileURLToPath(import.meta.url))
const projectRoot = resolve(appDir, '..')

export default defineConfig({
  plugins: [react()],
  // Some of this project imports images with uppercase extensions (e.g. .JPG/.PNG).
  // Tell Vite to treat them as static assets so it won't try to parse them as source code.
  assetsInclude: ['**/*.JPG', '**/*.PNG', '**/*.jpg', '**/*.png', '**/*.jpeg', '**/*.JPEG'],
  server: {
    host: '127.0.0.1',
    fs: {
      allow: [
        appDir,
        projectRoot,
      ],
    },
  },
})

