import { useState } from 'react'
import { C } from '../lib/theme'
import { SUBJECTS, CHAPTERS } from '../data'
import { Card, CardTitle, ProgressBar, Badge } from '../components/UI'

export default function Subjects({ store }) {
  const { state, toggleChapter } = store
  const [expanded, setExpanded] = useState(null)

  return (
    <div>
      {/* Summary bars */}
      <Card style={{ marginBottom: 14 }}>
        <CardTitle>📊 Subject Progress</CardTitle>
        {SUBJECTS.map(s => {
          const done = Object.keys(state.chaptersDone).filter(k => k.startsWith(s.id + '-')).length
          const pct  = Math.round((done / s.chapters) * 100)
          return (
            <div key={s.id} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
                <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{s.name}</span>
                <span style={{ fontFamily: 'monospace', fontSize: 11, color: s.color }}>{done}/{s.chapters}</span>
                <Badge color={s.color}>{pct}%</Badge>
              </div>
              <ProgressBar pct={pct} color={s.color} />
            </div>
          )
        })}
      </Card>

      {/* Chapter checklists */}
      {SUBJECTS.map(s => {
        const open = expanded === s.id
        const done = Object.keys(state.chaptersDone).filter(k => k.startsWith(s.id + '-')).length
        return (
          <Card key={s.id} style={{ marginBottom: 10, border: `1px solid ${open ? s.color + '55' : C.border}` }}>
            <div onClick={() => setExpanded(open ? null : s.id)} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</div>
                <div style={{ fontSize: 11, color: C.text2, marginTop: 2 }}>{done}/{s.chapters} chapters done</div>
              </div>
              <div style={{ color: C.text3, fontSize: 14 }}>{open ? '▲' : '▼'}</div>
            </div>

            {open && (
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {(CHAPTERS[s.id] || []).map((ch, idx) => {
                  const key   = `${s.id}-${idx}`
                  const isDone = !!state.chaptersDone[key]
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleChapter(key)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '8px 10px', borderRadius: 8, cursor: 'pointer',
                        background: isDone ? s.color + '11' : C.surface2,
                        border: `1px solid ${isDone ? s.color + '33' : 'transparent'}`,
                        transition: 'all 0.15s',
                      }}
                    >
                      <div style={{
                        width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                        border: `2px solid ${isDone ? s.color : C.text3}`,
                        background: isDone ? s.color : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 9, color: C.ink,
                      }}>
                        {isDone ? '✓' : ''}
                      </div>
                      <div style={{ fontSize: 12, flex: 1, color: isDone ? C.text2 : C.text, textDecoration: isDone ? 'line-through' : 'none' }}>
                        {ch}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </Card>
        )
      })}
    </div>
  )
}
