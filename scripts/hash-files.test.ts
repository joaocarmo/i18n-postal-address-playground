import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { withHashedUrls } from './hash-files.ts'

describe('withHashedUrls', () => {
  it('updates links and the import map', () => {
    const html = `<link rel="stylesheet" href="src/style.css" />
  <script type="importmap">{ "imports": { "lib": "./vendor/lib/index.js" } }</script>
  <script type="module" src="src/main.js"></script>`
    const renamed = new Map([
      ['src/style.css', 'src/style.aaaa1111.css'],
      ['src/main.js', 'src/main.bbbb2222.js'],
      ['src/fields.js', 'src/fields.cccc3333.js'],
    ])
    const result = withHashedUrls(html, renamed)
    assert.match(result, /href="src\/style\.aaaa1111\.css"/)
    assert.match(result, /src="src\/main\.bbbb2222\.js"/)
    const importMap = JSON.parse(
      /<script type="importmap">([\s\S]*?)<\/script>/.exec(result)?.[1] ?? '',
    )
    assert.deepEqual(importMap.imports, {
      lib: './vendor/lib/index.js',
      './src/main.js': './src/main.bbbb2222.js',
      './src/fields.js': './src/fields.cccc3333.js',
    })
  })
})
