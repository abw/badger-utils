// These mirror the "paths" in tsconfig.json
import { fileURLToPath } from 'node:url'

const dir = path => fileURLToPath(new URL(path, import.meta.url))

export default {
  '@/src':  dir('./src'),
  '@/test': dir('./test')
}
