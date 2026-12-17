import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import aliases from './aliases.js'

export default defineConfig({
  resolve: {
    alias: aliases
  },
  plugins: [
    dts({
      exclude: [
        'test',
        'website'
      ],
    })
  ],
  build: {
    sourcemap: true,
    lib: {
      entry: 'src/index.ts',
      name: '@abw/badger-utils',
      fileName: 'badger-utils'
    }
  },
  test: {
    include: ['test/**/*.[jt]s'],
    exclude: ['test/library/*.ts'],
    reporters: ['html'],
    outputFile: './tmp/test/index.html',
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      reportsDirectory: './tmp/coverage'
    },
  },
})
