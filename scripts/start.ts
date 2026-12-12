import { copyFileSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const [target, ...extra] = process.argv.slice(2)
if (!target || target.startsWith('--') || extra.length)
  throw Error('Usage: bun scripts/start.ts NEW_FOLDER')
const dest = resolve(target)
const src = resolve(import.meta.dir, '../assets/studio')
mkdirSync(dest) // Refuse existing destinations, including symlinks.
for (const file of ['package.json', 'bun.lock', 'studio.ts', 'grid.ts', 'render.ts', 'viewer.ts', 'art.ts']) {
  copyFileSync(join(src, file), join(dest, file))
}
console.log('Created', dest)
console.log('In that folder, run bun install --frozen-lockfile and bun run preview.')
