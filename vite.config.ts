import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }

export default defineConfig({
  base: '/i18n-postal-address-playground/',
  define: {
    __LIB_VERSION__: JSON.stringify(pkg.dependencies['i18n-postal-address']),
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'build',
  },
})
