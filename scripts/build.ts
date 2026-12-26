import { execFileSync } from 'node:child_process'
import { rm } from 'node:fs/promises'
import { copyStatic, outDir } from './static-files.ts'

await rm(outDir, { recursive: true, force: true })
// pnpm puts node_modules/.bin on the PATH of package scripts.
execFileSync('tsc', { stdio: 'inherit' })
await copyStatic()
