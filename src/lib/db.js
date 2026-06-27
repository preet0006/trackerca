import { neon } from '@neondatabase/serverless'

// ── Neon client (lazy-initialised) ──────────────────────────────
let _sql = null

function getSql() {
  if (_sql) return _sql
  const url = import.meta.env.VITE_NEON_DATABASE_URL
  if (!url) {
    console.warn('[DB] VITE_NEON_DATABASE_URL not set — DB features disabled.')
    return null
  }
  _sql = neon(url)
  return _sql
}

// ── Bootstrap schema ────────────────────────────────────────────
export async function initDb() {
  const sql = getSql()
  if (!sql) return { ok: false, error: 'No DB URL configured' }
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS user_state (
        id          SERIAL PRIMARY KEY,
        user_key    TEXT UNIQUE NOT NULL DEFAULT 'default',
        state_json  JSONB NOT NULL DEFAULT '{}',
        updated_at  TIMESTAMPTZ DEFAULT NOW()
      )
    `
    return { ok: true }
  } catch (err) {
    console.error('[DB] initDb error:', err)
    return { ok: false, error: err.message }
  }
}

// ── Test DB connection ───────────────────────────────────────────
export async function testConnection() {
  const sql = getSql()
  if (!sql) return { ok: false, error: 'No DB URL configured' }
  try {
    const result = await sql`SELECT NOW() AS server_time, version() AS pg_version`
    const row = result[0]
    return {
      ok: true,
      serverTime: row.server_time,
      pgVersion: row.pg_version,
    }
  } catch (err) {
    return { ok: false, error: err.message }
  }
}

// ── Load state from Neon ─────────────────────────────────────────
export async function loadStateFromDb(userKey = 'default') {
  const sql = getSql()
  if (!sql) return null
  try {
    const rows = await sql`
      SELECT state_json FROM user_state WHERE user_key = ${userKey} LIMIT 1
    `
    return rows.length ? rows[0].state_json : null
  } catch (err) {
    console.error('[DB] loadState error:', err)
    return null
  }
}

// ── Save state to Neon (upsert) ──────────────────────────────────
export async function saveStateToDb(stateObj, userKey = 'default') {
  const sql = getSql()
  if (!sql) return false
  try {
    await sql`
      INSERT INTO user_state (user_key, state_json, updated_at)
      VALUES (${userKey}, ${JSON.stringify(stateObj)}, NOW())
      ON CONFLICT (user_key)
      DO UPDATE SET state_json = EXCLUDED.state_json, updated_at = NOW()
    `
    return true
  } catch (err) {
    console.error('[DB] saveState error:', err)
    return false
  }
}
