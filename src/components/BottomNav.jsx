import { C } from '../lib/theme'
import { TABS } from '../data'

export default function BottomNav({ active, onChange }) {
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: 'rgba(13,13,20,0.97)', borderTop: `1px solid ${C.border}`,
      display: 'flex', backdropFilter: 'blur(20px)', zIndex: 50,
      paddingBottom: 'env(safe-area-inset-bottom)',
    }}>
      {TABS.map((tab, i) => (
        <button
          key={i}
          onClick={() => onChange(i)}
          style={{
            flex: 1, padding: '10px 4px 12px', background: 'none', border: 'none',
            cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
          }}
        >
          <span style={{ fontSize: 18 }}>{tab.icon}</span>
          <span style={{
            fontSize: 9, fontWeight: active === i ? 700 : 400, letterSpacing: 0.5,
            color: active === i ? C.gold : C.text3,
          }}>
            {tab.label}
          </span>
          {active === i && <div style={{ width: 16, height: 2, background: C.gold, borderRadius: 2 }} />}
        </button>
      ))}
    </div>
  )
}
