import { defineConfig } from 'vite'
import { resolve } from 'node:path'

const pages = [
  'index.html',
  'projects/adiona-dashboard.html',
  'projects/histopathology.html',
  'projects/pace-admin-dashboard.html',
  'projects/studymatch.html',
  'experience/adiona.html',
  'experience/macquarie-research.html',
  'experience/sap-tech-solutions.html',
  'experience/vihu-ai.html',
]

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map(page => [page.replace('.html', ''), resolve(page)])),
    },
  },
})
