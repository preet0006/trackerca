import { useCallback } from 'react'
import { C } from '../lib/theme'
import { SCHEDULE, EXAM_DATE } from '../data'
import { buildSchedule } from '../lib/ai'
import { useAI } from '../hooks/useAI'
import { Card, CardTitle, AIChatBox } from '../components/UI'

const SLOT_COLORS = { ca: C.gold, upsc: C.blue, break: C.green }
const CHIPS = [
  'I have 8 hours today',
  'Exam in 2 weeks!',
  'I work 9-6 on weekdays',
  'Weekend revision plan',
]

export default function Schedule() {
  const daysLeft = Math.ceil((EXAM_DATE - new Date()) / 86400000)
  const now = new Date()
  const nowHour = now.getHours() + now.getMinutes() / 60

  const schedFn = useCallback((p) => buildSchedule(p), [])
  const { response, loading, ask } = useAI(schedFn,
    'Tell me your available hours and I\'ll build your personalised schedule! ⏰')

  return (
    <div>
      {/* Fixed timetable */}
      <Card style={{ marginBottom: 14 }}>
        <CardTitle>⏰ Ideal Daily Schedule</CardTitle>
        {SCHEDULE.map((slot, i) => {
          const [h, m] = slot.time.split(':').map(Number)
          const slotHour  = h + m / 60
          const isCurrent = Math.abs(slotHour - nowHour) < 1
          const borderCol = SLOT_COLORS[slot.type] || C.text3
          return (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ fontFamily: 'monospace', fontSize: 11, color: isCurrent ? C.gold : C.text3, width: 42, flexShrink: 0, marginTop: 9, fontWeight: isCurrent ? 700 : 400 }}>
                {slot.time}
              </div>
              <div style={{
                flex: 1, background: isCurrent ? 'rgba(245,200,66,0.08)' : C.surface2,
                borderRadius: 8, padding: '8px 12px', fontSize: 12,
                borderLeft: `3px solid ${borderCol}`,
                opacity: slot.type === 'break' ? 0.6 : 1,
                color: isCurrent ? C.gold : C.text,
              }}>
                {isCurrent && <span style={{ marginRight: 6 }}>▶</span>}
                {slot.label}
              </div>
            </div>
          )
        })}
      </Card>

      {/* AI Schedule Builder */}
      <Card style={{ background: 'linear-gradient(135deg,rgba(177,133,255,0.06),rgba(108,159,255,0.04))', border: '1px solid rgba(177,133,255,0.2)' }}>
        <CardTitle>🤖 AI Schedule Builder</CardTitle>
        <AIChatBox
          response={response}
          loading={loading}
          onAsk={(q) => ask({ prompt: q, daysLeft })}
          placeholder="Tell me your available hours..."
          chips={CHIPS}
          badgeLabel="AI Planner"
        />
      </Card>
    </div>
  )
}
