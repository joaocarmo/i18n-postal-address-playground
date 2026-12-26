import { createHash } from 'node:crypto'
import { readdir, readFile, rename, writeFile } from 'node:fs/promises'
import { outDir } from './static-files.ts'

const importMapPattern = /(<script type="importmap">)([\s\S]*?)(<\/script>)/

/**
 * Returns the page with each renamed file's new URL. The stylesheet and the
 * entry script are linked by attribute. Modules that other modules import are
 * remapped in the import map, so the compiled code needs no rewriting.
 */
export const withHashedUrls = (html: string, renamed: Map<string, string>) => {
  const match = importMapPattern.exec(html)
  if (!match) throw new Error('index.html has no import map')
  const importMap = JSON.parse(match[2])
  for (const [from, to] of renamed) {
    if (from.endsWith('.js')) importMap.imports[`./${from}`] = `./${to}`
  }
  let result = html.replace(
    importMapPattern,
    () => `${match[1]}${JSON.stringify(importMap, null, 2)}${match[3]}`,
  )
  for (const [from, to] of renamed) {
    result = result.replaceAll(`="${from}"`, `="${to}"`)
  }
  return result
}

/** Adds a content hash to each file name in build/src, so a release never mixes old and new files. */
export const hashFiles = async () => {
  const renamed = new Map<string, string>()
  for (const name of await readdir(`${outDir}/src`)) {
    const from = `src/${name}`
    const hash = createHash('sha256')
      .update(await readFile(`${outDir}/${from}`))
      .digest('hex')
      .slice(0, 8)
    const to = from.replace(/\.(js|css)$/, `.${hash}.$1`)
    await rename(`${outDir}/${from}`, `${outDir}/${to}`)
    renamed.set(from, to)
  }
  const page = `${outDir}/index.html`
  await writeFile(page, withHashedUrls(await readFile(page, 'utf8'), renamed))
}
