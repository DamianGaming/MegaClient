import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const app = readFileSync(new URL('../src/renderer/src/App.tsx', import.meta.url), 'utf8')
const styles = readFileSync(new URL('../src/renderer/src/styles.css', import.meta.url), 'utf8')
const launcher = readFileSync(new URL('../src/main/services/launcher.ts', import.meta.url), 'utf8')
const modrinth = readFileSync(new URL('../src/main/services/modrinth.ts', import.meta.url), 'utf8')

test('game launch keeps the Electron process responsive while background work is paused', () => {
  assert.match(launcher, /Keep Electron at normal OS priority/)
  assert.doesNotMatch(launcher, /setElectronPriority\(active\)/)
  assert.match(app, /document\.hidden \? 500 : 220/)
})

test('Discover supports sorting and category filtering through Modrinth facets', () => {
  assert.match(app, /Most downloaded/)
  assert.match(app, /Recently updated/)
  assert.match(app, /All categories/)
  assert.match(app, /category: type === 'mod' \? category : ''/)
  assert.match(modrinth, /categories:\$\{input\.category\}/)
  assert.match(modrinth, /input\.sort \?\? \(input\.query\.trim\(\) \? 'relevance' : 'downloads'\)/)
})

test('server and launcher logos are no longer layered over decorative artwork', () => {
  assert.match(app, /<div className="server-art">\s*\{status\?\.icon/)
  assert.doesNotMatch(app, /<div className="startup-art"[^>]*><PixelScene/)
  assert.doesNotMatch(app, /<PixelScene className="splash-scene"/)
  assert.match(styles, /\.server-art \{[^}]*background: transparent/)
  assert.match(styles, /\.server-art img, \.server-art svg \{[^}]*box-shadow: none; border: 0; background: transparent/)
})

test('local hosting has server search, status filters and searchable console output', () => {
  assert.match(app, /aria-label="Filter local servers"/)
  assert.match(app, /serverStatusFilter === 'running'/)
  assert.match(app, /serverStatusFilter === 'stopped'/)
  assert.match(app, /aria-label="Filter server console"/)
  assert.match(app, /No console lines match this filter/)
})
