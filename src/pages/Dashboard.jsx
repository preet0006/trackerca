import { useState, useEffect, useCallback } from 'react'
import { C } from '../lib/theme'
import { SUBJECTS, EXAM_DATE } from '../data'
import { getDailyGreeting, askAdvisor } from '../lib/ai'
import { useAI } from '../hooks/useAI'
import { Card, CardTitle, Btn, Input, Select, AIBadge, AIChatBox } from '../components/UI'
import PieChart from '../components/PieChart'

const ADVISOR_CHIPS = [
  'Study split for 6 subjects?',
  'I have 4 hours today — what to study?',
  'Motivate me!',
  'Which chapters have highest weightage?',
]

export default function Dashboard({ store }) {
  const { state, todayStr, totalHours, streak, todayTasks, logTime, addTask, toggleTask } = store
  const [logSubj, setLogSubj] = useState('fr')
  const [logHrs,  setLogHrs]  = useState('')
  const [showAddTask, setShowAddTask] = useState(false)
  const [newTask, setNewTask] = useState({ name: '', color: C.gold, time: '' })

  const daysLeft    = Math.ceil((EXAM_DATE - new Date()) / 86400000)
  const chapsDone   = Object.keys(state.chaptersDone).length
  const totalPossible = SUBJECTS.reduce((a,s) => a + s.chapters, 0)
  const overallPct  = Math.round((chapsDone / totalPossible) * 100)
  const avgScore    = state.testScores.length
    ? Math.round(state.testScores.reduce((a,b) => a+b,0) / state.testScores.length)
    : 0

  // AI Greeting
  const greetFn = useCallback((p) => getDailyGreeting(p), [])
  const { response: greetMsg, loading: greetLoading, ask: loadGreeting } = useAI(greetFn,
    'Loading your personalised advice for today...')

  useEffect(() => {
    loadGreeting({ daysLeft, chapsDone, streak })
  }, []) // eslint-disable-line

  // AI Advisor
  const advisorFn = useCallback((p) => askAdvisor(p), [])
  const { response: aiReply, loading: aiLoading, ask: askAi } = useAI(advisorFn, greetMsg)

  const handleAsk = (q) => askAi({ question: q, daysLeft, chapsDone })

  const pieData = [
    { label: 'FR & FSA',     value: state.timeLog.fr,    color: '#F5C842' },
    { label: 'AFM',          value: state.timeLog.afm,   color: '#6C9FFF' },
    { label: 'Audit',        value: state.timeLog.audit, color: '#4ECCA3' },
    { label: 'Law',          value: state.timeLog.law,   color: '#FF9A3C' },
    { label: 'Direct Tax',   value: state.timeLog.dt,    color: '#B185FF' },
    { label: 'Indirect Tax', value: state.timeLog.idt,   color: '#FF7EB3' },
    { label: 'UPSC',         value: state.timeLog.upsc,  color: '#60C0FF' },
    { label: 'Break',        value: state.timeLog.break, color: '#404060' },
  ]

  const handleLog = () => {
    logTime(logSubj, logHrs)
    setLogHrs('')
  }

  const handleAddTask = () => {
    if (!newTask.name.trim()) return
    addTask(newTask)
    setNewTask({ name: '', color: C.gold, time: '' })
    setShowAddTask(false)
  }

  const now = new Date()

  return (
    <div>
      {/* Hero Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, marginBottom: 16 }}>
        {[
          { val: streak,             label: 'Streak 🔥', color: C.gold   },
          { val: totalHours.toFixed(1)+'h', label: 'Hours',  color: C.green  },
          { val: overallPct+'%',     label: 'Overall', color: C.blue   },
          { val: avgScore ? avgScore+'%' : state.testScores.length, label: 'Tests',   color: C.purple },
        ].map((s, i) => (
          <div key={i} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: '10px 8px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Georgia,serif', fontSize: 20, fontWeight: 900, color: s.color, lineHeight: 1 }}>{s.val}</div>
            <div style={{ fontSize: 9, color: C.text3, marginTop: 4, letterSpacing: 0.5 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Today Tasks */}
      <Card style={{ marginBottom: 14 }}>
        <CardTitle>📋 Today's Tasks</CardTitle>
        {todayTasks.length === 0 && (
          <div style={{ color: C.text3, fontSize: 12, padding: '6px 0 10px' }}>No tasks yet. Add your first task!</div>
        )}
        {todayTasks.map(t => (
          <div key={t.id} onClick={() => toggleTask(t.id)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: C.surface2, borderRadius: 10, marginBottom: 8, cursor: 'pointer', opacity: t.done ? 0.5 : 1 }}>
            <div style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${t.done ? C.green : C.text3}`, background: t.done ? C.green : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: C.ink, flexShrink: 0 }}>{t.done ? '✓' : ''}</div>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: t.color, flexShrink: 0 }} />
            <div style={{ flex: 1, fontSize: 13, textDecoration: t.done ? 'line-through' : 'none' }}>{t.name}</div>
            <div style={{ fontSize: 11, color: C.text3, fontFamily: 'monospace' }}>{t.time}</div>
          </div>
        ))}

        {showAddTask ? (
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Input value={newTask.name} onChange={e => setNewTask({...newTask, name: e.target.value})} placeholder="Task name..." />
            <Input value={newTask.time} onChange={e => setNewTask({...newTask, time: e.target.value})} placeholder="Time (e.g. 2 hrs)" />
            <div style={{ display: 'flex', gap: 8 }}>
              {[C.gold, C.blue, C.green, C.orange, C.purple, C.pink].map(col => (
                <div key={col} onClick={() => setNewTask({...newTask, color: col})} style={{ width: 26, height: 26, borderRadius: '50%', background: col, border: newTask.color === col ? '3px solid white' : '3px solid transparent', cursor: 'pointer' }} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn onClick={handleAddTask} style={{ flex: 1, padding: 11 }}>Add ✓</Btn>
              <Btn onClick={() => setShowAddTask(false)} variant="ghost" style={{ flex: 1, padding: 11 }}>Cancel</Btn>
            </div>
          </div>
        ) : (
          <Btn onClick={() => setShowAddTask(true)} style={{ width: '100%', marginTop: 4, padding: 11 }}>+ Add Task</Btn>
        )}
      </Card>

      {/* Time Pie */}
      <Card style={{ marginBottom: 14 }}>
        <CardTitle>🥧 Time Distribution</CardTitle>
        <PieChart data={pieData} size={130} inner={38} />
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: 11, color: C.text3, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Log Study Time</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Select value={logSubj} onChange={e => setLogSubj(e.target.value)} style={{ flex: 2 }}>
              {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              <option value="upsc">UPSC / Punjab History</option>
              <option value="break">Break / Other</option>
            </Select>
            <Input value={logHrs} onChange={e => setLogHrs(e.target.value)} type="number" placeholder="Hrs" style={{ width: 64, textAlign: 'center' }} />
            <Btn onClick={handleLog} style={{ padding: '10px 14px' }}>Log</Btn>
          </div>
        </div>
      </Card>

      {/* AI Advisor */}
      <Card style={{ marginBottom: 14, background: 'linear-gradient(135deg,rgba(177,133,255,0.06),rgba(108,159,255,0.04))', border: '1px solid rgba(177,133,255,0.2)' }}>
        <CardTitle>🤖 Your CA Advisor</CardTitle>
        <AIChatBox
          response={greetLoading ? 'Loading your personalised tip...' : (aiReply || greetMsg)}
          loading={aiLoading || greetLoading}
          onAsk={handleAsk}
          placeholder="Ask anything about CA Final..."
          chips={ADVISOR_CHIPS}
          badgeLabel="AI Tutor"
        />
      </Card>

      {/* Streak */}
      <Card>
        <CardTitle>🔥 Study Streak — Last 30 Days</CardTitle>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {Array.from({ length: 30 }, (_, i) => {
            const d = new Date(); d.setDate(d.getDate() - (29 - i))
            const ds = d.toDateString()
            const isToday = ds === todayStr
            const done = state.streak.includes(ds)
            return (
              <div key={i} style={{
                width: 28, height: 28, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 9, fontFamily: 'monospace', fontWeight: isToday ? 700 : 400,
                background: isToday ? C.gold : done ? 'rgba(78,204,163,0.2)' : 'rgba(255,107,107,0.08)',
                color:      isToday ? C.ink  : done ? C.green             : 'rgba(255,107,107,0.35)',
                boxShadow:  isToday ? `0 0 10px ${C.gold}66` : 'none',
              }}>
                {d.getDate()}
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
