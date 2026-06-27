import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const envPath = resolve(__dirname, '../.env')

console.log('Reading:', envPath)
const raw = readFileSync(envPath, 'utf-8')

const lines = raw.split(/\r?\n/)
let found = null
for (const line of lines) {
  const m = line.match(/^([^#=]+)=(.*)$/)
  if (m) {
    const k = m[1].trim()
    const v = m[2].trim()
    if (k === 'VITE_NEON_DATABASE_URL') {
      found = v
      break
    }
  }
}

console.log('Parsed VITE_NEON_DATABASE_URL length:', found ? found.length : 0)
console.log('First 80 chars:', found ? found.slice(0, 80) : 'NOT FOUND')

// mimic scripts/testDb.js env injection
lines.forEach(line => {
  const m = line.match(/^([^#=]+)=(.*)$/)
  if (m) process.env[m[1].trim()] = m[2].trim()
})

console.log('After inject, process.env.VITE_NEON_DATABASE_URL is set:', !!process.env.VITE_NEON_DATABASE_URL)

