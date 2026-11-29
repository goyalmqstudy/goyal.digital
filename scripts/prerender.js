import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { default: App, pagePaths } = await server.ssrLoadModule(`/@fs${resolve('src/App.jsx')}`)
  for (const page of pagePaths) {
    const path = `dist/${page}`
    const html = await readFile(path, 'utf8')
    const markup = renderToString(createElement(App, { page }))
    const placeholder = '<div id="root"></div>'
    if (!html.includes(placeholder)) throw new Error(`Missing root in ${path}`)
    await writeFile(path, html.replace(placeholder, `<div id="root">${markup}</div>`))
  }
} finally {
  await server.close()
}
