import { copyFileSync } from 'fs'
import { join } from 'path'

const src = join(process.cwd(), 'dist', 'index.html')
const dest = join(process.cwd(), 'dist', '404.html')

try {
  copyFileSync(src, dest)
  console.log('Copied dist/index.html → dist/404.html')
} catch (err) {
  console.error('Failed to copy index.html to 404.html:', err)
  process.exit(1)
}
