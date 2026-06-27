import { C } from '../lib/theme'
import { EXAM_DATE } from '../data'

export default function Header({ dbStatus }) {
  const daysLeft = Math.ceil((EXAM_DATE - new Date()) / 86400000)

  const statusColor = { ok: C.green, syncing: C.gold, error: C.red, disabled: C.text3, idle: C.text3 }[dbStatus] || C.text3
  const statusLabel = { ok: '☁ Synced', syncing: '⏳ Syncing', error: '⚠ Offline', disabled: '💾 Local', idle: '' }[dbStatus] || ''

  const now = new Date()
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div style={{
      background: 'rgba(13,13,20,0.97)', borderBottom: `1px solid ${C.border}`,
      padding: '14px 16px', position: 'sticky', top: 0, zIndex: 50,
      backdropFilter: 'blur(20px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36,
            background: `linear-gradient(135deg,${C.gold},${C.goldDark})`,
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, fontSize: 14, color: C.ink, fontFamily: 'Georgia,serif',
            boxShadow: `0 4px 16px rgba(245,200,66,0.3)`,
          }}>CA</div>
          <div>
            <div style={{ fontFamily: 'Georgia,serif', fontSize: 16, fontWeight: 700, color: C.gold, lineHeight: 1 }}>PrepVault</div>
            <div style={{ fontSize: 9, color: C.text3, letterSpacing: 2, textTransform: 'uppercase', marginTop: 2 }}>CA Final · Nov 2027</div>
          </div>
        </div>

        {/* Countdown + DB Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {statusLabel && (
            <div style={{ fontSize: 9, color: statusColor, letterSpacing: 0.5 }}>{statusLabel}</div>
          )}
          <div style={{
            background: 'rgba(245,200,66,0.08)', border: `1px solid rgba(245,200,66,0.2)`,
            borderRadius: 20, padding: '6px 14px', textAlign: 'center',
          }}>
            <div style={{ fontSize: 9, color: C.text3, letterSpacing: 1, textTransform: 'uppercase' }}>Days Left</div>
            <div style={{ fontFamily: 'monospace', fontSize: 20, color: C.gold, fontWeight: 700, lineHeight: 1.2 }}>{daysLeft}</div>
          </div>
        </div>
      </div>
      <div style={{ fontSize: 11, color: C.text3, marginTop: 6 }}>{dateStr}</div>
    </div>
  )
}
