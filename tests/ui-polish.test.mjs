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

test('Discover uses launcher-native filters and clearly marks installed content', () => {
  assert.match(app, /<SelectMenu ariaLabel="Sort results"/)
  assert.match(app, /<SelectMenu ariaLabel="Mod category"/)
  assert.match(app, /installedIds\.has\(hit\.project_id\)/)
  assert.match(app, /<Check size=\{14\} \/> Installed/)
  assert.match(app, /mod\.enabled \? 'Enabled' : 'Disabled'/)
  assert.match(app, /pack\.enabled \? 'Enabled' : 'Disabled'/)
  assert.match(styles, /\.discover-select \.select-trigger/)
})

test('local server hosting feature and bridge are fully removed while partner servers remain', () => {
  assert.doesNotMatch(app, /HostedServersView|id: 'hosting'|window\.mega\.hosting/)
  assert.doesNotMatch(styles, /\.hosted-/)
  assert.doesNotMatch(sourceTextSafe('src/preload/index.ts'), /hosting:/)
  assert.doesNotMatch(sourceTextSafe('src/main/index.ts'), /hostedServers|initHostedServers|shutdownHostedServers/)
  assert.match(app, /play\.willowsmp\.co\.uk/)
})

function sourceTextSafe(path) { return readFileSync(new URL(`../${path}`, import.meta.url), 'utf8') }
