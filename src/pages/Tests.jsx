import { useState } from 'react'
import { C } from '../lib/theme'
import { SUBJECTS, QUICK_TESTS, MOCK_TESTS } from '../data'
import { Card, CardTitle, Btn, Input, Select, AIBadge } from '../components/UI'
import TestModal from '../components/TestModal'

export default function Tests({ store }) {
  const { state, addTestScore } = store
  const [testModal, setTestModal] = useState(null) // { subject, chapter }
  const [testSubj,  setTestSubj]  = useState(SUBJECTS[0].name)
  const [testCh,    setTestCh]    = useState('')

  const avgScore = state.testScores.length
    ? Math.round(state.testScores.reduce((a,b) => a+b,0) / state.testScores.length)
    : null

  return (
    <div>
      {/* AI Test Generator */}
      <Card style={{ marginBottom: 14, background: 'linear-gradient(135deg,rgba(177,133,255,0.06),rgba(108,159,255,0.04))', border: '1px solid rgba(177,133,255,0.2)' }}>
        <AIBadge label="AI Test Generator" />
        <CardTitle>⚡ Generate Chapter Test</CardTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Select value={testSubj} onChange={e => setTestSubj(e.target.value)}>
            {SUBJECTS.map(s => <option key={s.id}>{s.name}</option>)}
          </Select>
          <Input
            value={testCh}
            onChange={e => setTestCh(e.target.value)}
            placeholder="Chapter / topic (e.g. IND AS 21, Capital Gains...)"
          />
          <Btn
            onClick={() => setTestModal({ subject: testSubj, chapter: testCh || testSubj })}
            style={{ width: '100%', padding: 13, fontSize: 14 }}
          >
            ⚡ Start AI Test (5 MCQs)
          </Btn>
        </div>
      </Card>

      {/* Quick Tests */}
      <Card style={{ marginBottom: 14 }}>
        <CardTitle>📝 Quick Chapter Tests</CardTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {QUICK_TESTS.map((t, i) => (
            <div
              key={i}
              onClick={() => setTestModal({ subject: t.subject, chapter: t.chapter })}
              style={{ background: C.surface2, borderRadius: 10, padding: '12px 10px', cursor: 'pointer', border: `1px solid ${C.border}`, transition: 'border-color 0.2s' }}
            >
              <div style={{ fontSize: 10, color: C.text3, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{t.subject}</div>
              <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8, lineHeight: 1.4 }}>{t.chapter}</div>
              <div style={{ fontSize: 11, color: C.gold }}>Start Test →</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Mock Tests */}
      <Card style={{ marginBottom: 14 }}>
        <CardTitle>🏆 Full Mock Tests</CardTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {MOCK_TESTS.map((m, i) => (
            <div
              key={i}
              onClick={() => setTestModal({ subject: 'CA Final', chapter: m.topic })}
              style={{ background: C.surface2, borderRadius: 12, padding: '14px 12px', cursor: 'pointer', textAlign: 'center', border: `1px solid ${C.border}` }}
            >
              <div style={{ fontSize: 28, marginBottom: 6 }}>{m.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{m.name}</div>
              <div style={{ fontSize: 11, color: C.text2, marginBottom: 10 }}>{m.info}</div>
              <div style={{ background: `linear-gradient(135deg,${C.gold},${C.goldDark})`, borderRadius: 20, padding: '5px 14px', fontSize: 11, fontWeight: 700, color: C.ink, display: 'inline-block' }}>Start →</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Score History */}
      {state.testScores.length > 0 && (
        <Card>
          <CardTitle>📊 Your Test Scores</CardTitle>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {state.testScores.map((s, i) => (
              <div key={i} style={{ background: s >= 60 ? 'rgba(78,204,163,0.1)' : 'rgba(255,107,107,0.1)', color: s >= 60 ? C.green : C.red, borderRadius: 8, padding: '4px 10px', fontFamily: 'monospace', fontSize: 12, fontWeight: 600 }}>
                {s}%
              </div>
            ))}
          </div>
          {avgScore !== null && (
            <div style={{ fontSize: 13, color: C.text2 }}>
              Average Score: <span style={{ color: C.gold, fontFamily: 'monospace', fontWeight: 700 }}>{avgScore}%</span>
            </div>
          )}
        </Card>
      )}

      {/* Test Modal */}
      {testModal && (
        <TestModal
          open={!!testModal}
          onClose={() => setTestModal(null)}
          subject={testModal.subject}
          chapter={testModal.chapter}
          onScoreRecord={(score) => { addTestScore(score); }}
        />
      )}
    </div>
  )
}
