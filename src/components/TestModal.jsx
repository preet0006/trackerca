import { useState } from 'react'
import { C } from '../lib/theme'
import { BottomSheet, Btn, Spinner } from './UI'
import { generateMCQs } from '../lib/ai'

const RESULT_MSG = (pct) =>
  pct >= 80 ? '🌟 Excellent! Keep it up!'
  : pct >= 60 ? '📖 Good work! Revise weak areas.'
  : '💛 Needs revision. Don\'t give up!'

export default function TestModal({ open, onClose, subject, chapter, onScoreRecord }) {
  const [questions, setQuestions] = useState([])
  const [idx,       setIdx]       = useState(0)
  const [score,     setScore]     = useState(0)
  const [answered,  setAnswered]  = useState(false)
  const [selected,  setSelected]  = useState(null)
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState(null)
  const [finished,  setFinished]  = useState(false)

  // Reset & load when opened
  const handleOpen = async () => {
    setQuestions([]); setIdx(0); setScore(0)
    setAnswered(false); setSelected(null)
    setFinished(false); setError(null)
    setLoading(true)
    try {
      const qs = await generateMCQs({ subject, chapter })
      setQuestions(qs)
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  // Trigger load when sheet opens
  const wasOpen = open
  if (open && !wasOpen) handleOpen()

  const answerQ = (optIdx) => {
    if (answered) return
    setAnswered(true)
    setSelected(optIdx)
    if (optIdx === questions[idx].ans) setScore(s => s + 1)
  }

  const nextQ = () => {
    if (idx + 1 >= questions.length) {
      const finalScore = Math.round(((score + (selected === questions[idx].ans ? 0 : 0)) / questions.length) * 100)
      // Actually recalculate cleanly
      const correct = score + (selected === questions[idx]?.ans ? 1 : 0)
      const pct = Math.round((correct / questions.length) * 100)
      onScoreRecord(pct)
      setFinished(true)
    } else {
      setIdx(i => i + 1)
      setAnswered(false)
      setSelected(null)
    }
  }

  const q = questions[idx]
  const finalPct = questions.length ? Math.round((score / questions.length) * 100) : 0

  return (
    <BottomSheet open={open} onClose={onClose} title={chapter || subject}>
      {loading && (
        <div style={{ textAlign: 'center', padding: '30px 0', color: C.text2, fontSize: 13 }}>
          <Spinner size={20} /> Generating 5 AI-powered MCQs...
        </div>
      )}

      {error && (
        <div style={{ color: C.red, fontSize: 13, padding: '16px 0' }}>
          ⚠ {error}<br />
          <Btn onClick={handleOpen} style={{ marginTop: 12 }}>Retry</Btn>
        </div>
      )}

      {finished && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 44, marginBottom: 10 }}>{finalPct >= 60 ? '🎉' : '💪'}</div>
          <div style={{ fontFamily: 'Georgia,serif', fontSize: 28, fontWeight: 900, color: C.gold }}>{score}/{questions.length}</div>
          <div style={{ fontSize: 15, color: C.text2, margin: '6px 0 16px' }}>{finalPct}% Score</div>
          <div style={{ fontSize: 13, color: finalPct >= 60 ? C.green : C.orange, marginBottom: 24 }}>
            {RESULT_MSG(finalPct)}
          </div>
          <Btn onClick={onClose} style={{ width: '100%', padding: 14 }}>Done ✓</Btn>
        </div>
      )}

      {!loading && !error && !finished && q && (
        <div>
          <div style={{ fontSize: 11, color: C.text3, marginBottom: 12, fontFamily: 'monospace' }}>
            Q {idx + 1}/{questions.length} · Score: {score}
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.75, marginBottom: 16, color: C.text }}>{q.q}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {q.opts.map((opt, i) => {
              let bg = C.surface2, border = 'transparent'
              if (answered) {
                if (i === q.ans)     { bg = 'rgba(78,204,163,0.1)'; border = C.green }
                else if (i === selected) { bg = 'rgba(255,107,107,0.1)'; border = C.red }
              }
              return (
                <div
                  key={i}
                  onClick={() => answerQ(i)}
                  style={{
                    padding: '12px 14px', background: bg,
                    borderRadius: 10, border: `2px solid ${border}`,
                    cursor: answered ? 'default' : 'pointer', fontSize: 13, color: C.text,
                    transition: 'all 0.15s',
                  }}
                >
                  {opt}
                </div>
              )
            })}
          </div>
          {answered && (
            <div style={{ marginTop: 12, padding: 12, background: 'rgba(78,204,163,0.08)', borderRadius: 10, fontSize: 12, color: C.text2, borderLeft: `3px solid ${C.green}` }}>
              💡 {q.exp}
            </div>
          )}
          {answered && (
            <Btn onClick={nextQ} style={{ width: '100%', marginTop: 14, padding: 13 }}>
              {idx + 1 < questions.length ? 'Next Question →' : `Finish (${score}/${questions.length})`}
            </Btn>
          )}
        </div>
      )}
    </BottomSheet>
  )
}
