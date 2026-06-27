import { useState } from 'react'
import { testConnection } from '../lib/db'
import { C } from '../lib/theme'

/**
 * Utility component to test Neon DB connection.
 * Render this anywhere during dev to verify DB is working.
 * Remove from production or gate behind an admin flag.
 */
export default function DBTest() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const run = async () => {
    setLoading(true)
    const r = await testConnection()
    setResult(r)
    setLoading(false)
  }

  return (
    <div style={{ background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, marginBottom: 14 }}>
      <div style={{ fontSize: 11, color: C.text3, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>🔌 Neon DB Connection Test</div>
      <button
        onClick={run}
        disabled={loading}
        style={{ background: `linear-gradient(135deg,${C.green},#2aaa7f)`, border: 'none', borderRadius: 8, padding: '8px 16px', color: C.ink, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
      >
        {loading ? 'Testing...' : 'Test Connection'}
      </button>
      {result && (
        <div style={{ marginTop: 12, fontFamily: 'monospace', fontSize: 11 }}>
          {result.ok ? (
            <div style={{ color: C.green }}>
              ✅ Connected!<br />
              🕐 Server time: {new Date(result.serverTime).toLocaleString()}<br />
              🐘 {result.pgVersion?.split(' ').slice(0,2).join(' ')}
            </div>
          ) : (
            <div style={{ color: C.red }}>
              ❌ Error: {result.error}<br />
              <span style={{ color: C.text3 }}>Check VITE_NEON_DATABASE_URL in your .env file</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
