import { cp } from 'node:fs/promises'

for (const path of ['index.html', 'projects', 'experience', 'assets', 'images', 'favicon.svg']) {
  await cp(`dist/${path}`, path, { recursive: true })
}
