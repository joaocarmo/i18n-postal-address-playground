import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'

export const outDir = 'build'

const libraryDist = new URL('./', import.meta.resolve('i18n-postal-address'))
const libraryRoot = new URL('../', libraryDist)
const { version } = JSON.parse(
  await readFile(new URL('package.json', libraryRoot), 'utf8'),
)

/** Copies everything except the compiled scripts into the output folder. */
export const copyStatic = async () => {
  await mkdir(`${outDir}/src`, { recursive: true })
  await cp('public', outDir, { recursive: true })
  await cp('src/style.css', `${outDir}/src/style.css`)

  // The version in the folder name keeps cached copies of an older release apart.
  const vendor = `${outDir}/vendor/i18n-postal-address@${version}`
  await cp(libraryDist, vendor, {
    recursive: true,
    filter: (source) => !source.endsWith('.d.ts'),
  })
  await cp(new URL('LICENSE', libraryRoot), `${vendor}/LICENSE`)

  const html = await readFile('index.html', 'utf8')
  await writeFile(
    `${outDir}/index.html`,
    html.replaceAll('%LIB_VERSION%', version),
  )
}
