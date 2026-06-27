import { useCallback } from 'react'
import { C } from '../lib/theme'
import { PUNJAB_TOPICS } from '../data'
import { askUPSC } from '../lib/ai'
import { useAI } from '../hooks/useAI'
import { Card, CardTitle, AIChatBox, Badge } from '../components/UI'

const CHIPS = [
  'Punjab history overview for UPSC',
  'Maharaja Ranjit Singh & Sikh Empire',
  'Partition of Punjab 1947',
  'Bhakti & Sufi movement in Punjab',
]

export default function UPSC({ store }) {
  const { state, togglePunjab } = store
  const upscFn = useCallback((p) => askUPSC(p), [])
  const { response, loading, ask } = useAI(upscFn,
    'Ask me anything about Punjab History or UPSC preparation! 🏛️')

  return (
    <div>
      {/* Info strip */}
      <div style={{ background: 'rgba(108,159,255,0.08)', border: '1px solid rgba(108,159,255,0.2)', borderRadius: 12, padding: '12px 14px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 22 }}>🎯</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.blue }}>Hobby Section</div>
          <div style={{ fontSize: 11, color: C.text2, marginTop: 2 }}>30–45 mins/day · Enjoy alongside CA Final</div>
        </div>
        <Badge color={C.blue}>{state.punjabDone.length}/{PUNJAB_TOPICS.length}</Badge>
      </div>

      {/* Topics Checklist */}
      <Card style={{ marginBottom: 14 }}>
        <CardTitle>🏛️ Punjab History Topics</CardTitle>
        {PUNJAB_TOPICS.map(t => {
          const done = state.punjabDone.includes(t.id)
          return (
            <div
              key={t.id}
              onClick={() => togglePunjab(t.id)}
              style={{
                display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: '10px', marginBottom: 8, borderRadius: 10, cursor: 'pointer',
                background: done ? 'rgba(108,159,255,0.1)' : C.surface2,
                border: `1px solid ${done ? 'rgba(108,159,255,0.3)' : 'transparent'}`,
                transition: 'all 0.15s',
              }}
            >
              <div style={{ width: 24, height: 24, background: 'rgba(108,159,255,0.15)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: C.blue, fontFamily: 'monospace', flexShrink: 0, marginTop: 2 }}>
                {t.id}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3, textDecoration: done ? 'line-through' : 'none', color: done ? C.text2 : C.text }}>{t.title}</div>
                <div style={{ fontSize: 11, color: C.text2, lineHeight: 1.5 }}>{t.sub}</div>
              </div>
              <div style={{ width: 18, height: 18, border: `2px solid ${done ? C.blue : C.text3}`, borderRadius: 4, background: done ? C.blue : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: C.ink, flexShrink: 0, marginTop: 2 }}>
                {done ? '✓' : ''}
              </div>
            </div>
          )
        })}
      </Card>

      {/* AI Tutor */}
      <Card style={{ background: 'linear-gradient(135deg,rgba(108,159,255,0.06),rgba(78,204,163,0.04))', border: '1px solid rgba(108,159,255,0.2)' }}>
        <CardTitle>🤖 Punjab History AI Tutor</CardTitle>
        <AIChatBox
          response={response}
          loading={loading}
          onAsk={(q) => ask({ question: q })}
          placeholder="Ask about Punjab history..."
          chips={CHIPS}
          badgeLabel="AI Guide"
        />
      </Card>
    </div>
  )
}
