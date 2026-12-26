import { spawn } from 'node:child_process'
import { watch } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { copyStatic, outDir } from './static-files.ts'

const port = 3000
const root = resolve(outDir)
const contentTypes: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
}

const recopy = () => copyStatic().catch(console.error)

await copyStatic()
const compiler = spawn('tsc', ['--watch', '--preserveWatchOutput'], {
  stdio: 'inherit',
})
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    compiler.kill()
    process.exit()
  })
}
// Watch folders, because editors that save by renaming end a watch on a file.
watch('.', (_, file) => file === 'index.html' && recopy())
watch('src', (_, file) => file === 'style.css' && recopy())
watch('public', { recursive: true }, recopy)

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost')
    const path = resolve(
      root,
      `.${decodeURIComponent(pathname)}`,
      pathname.endsWith('/') ? 'index.html' : '',
    )
    if (!path.startsWith(root + sep)) {
      response.writeHead(403).end()
      return
    }
    const body = await readFile(path)
    response.writeHead(200, {
      'cache-control': 'no-store',
      'content-type': contentTypes[extname(path)] ?? 'application/octet-stream',
    })
    response.end(body)
  } catch {
    response.writeHead(404).end()
  }
}).listen(port, 'localhost', () => {
  console.log(`Serving ${outDir}/ at http://localhost:${port}/`)
})
