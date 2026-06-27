/**
 * Run: npm run db:test
 * Tests Neon DB connection & bootstraps the schema.
 */
import { neon } from '@neondatabase/serverless'
import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Load .env manually (no dotenv dep needed)
try {
  const envPath = resolve(__dirname, '../.env')
  const raw = readFileSync(envPath, 'utf-8')
  const lines = raw.split(/\r?\n/)
  lines.forEach(line => {
    const m = line.match(/^([^#=]+)=(.*)$/)
    if (m) process.env[m[1].trim()] = m[2].trim()
  })
} catch {
  console.error('⚠  Could not read .env — make sure it exists (copy .env.example → .env)')
  process.exit(1)
}

const url = process.env.VITE_NEON_DATABASE_URL
if (!url || url.includes('xxxx')) {
  console.error('❌ VITE_NEON_DATABASE_URL is not set or still has placeholder value.')
  console.error('   Edit your .env file with your real Neon connection string.')
  process.exit(1)
}

console.log('🔌 Connecting to Neon...\n')
const sql = neon(url)

try {
  // 1. Basic ping
  const ping = await sql`SELECT NOW() AS t, version() AS v`
  console.log('✅ Connected!')
  console.log('   Server time :', new Date(ping[0].t).toLocaleString())
  console.log('   PG version  :', ping[0].v.split(' ').slice(0,2).join(' '))

  // 2. Create schema
  await sql`
    CREATE TABLE IF NOT EXISTS user_state (
      id          SERIAL PRIMARY KEY,
      user_key    TEXT UNIQUE NOT NULL DEFAULT 'default',
      state_json  JSONB NOT NULL DEFAULT '{}',
      updated_at  TIMESTAMPTZ DEFAULT NOW()
    )
  `
  console.log('\n✅ Table "user_state" is ready.')

  // 3. Upsert test row
  await sql`
    INSERT INTO user_state (user_key, state_json)
    VALUES ('__test__', '{"test":true}')
    ON CONFLICT (user_key) DO UPDATE SET state_json = '{"test":true}', updated_at = NOW()
  `
  console.log('✅ Upsert test row: OK')

  // 4. Read it back
  const rows = await sql`SELECT state_json FROM user_state WHERE user_key = '__test__'`
  console.log('✅ Read test row :', JSON.stringify(rows[0].state_json))

  // 5. Cleanup
  await sql`DELETE FROM user_state WHERE user_key = '__test__'`
  console.log('✅ Cleanup: OK')

  console.log('\n🎉 All checks passed! Your Neon DB is ready for PrepVault.\n')
} catch (err) {
  console.error('\n❌ DB Error:', err.message)
  process.exit(1)
}

