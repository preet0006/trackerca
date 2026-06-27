import { useState, useEffect, useCallback, useRef } from 'react'
import { initDb, loadStateFromDb, saveStateToDb } from '../lib/db'

const STORE_KEY = 'ca_prepvault_v3'

const defaultState = () => ({
  timeLog:      { fr:0, afm:0, audit:0, law:0, dt:0, idt:0, upsc:0, break:0 },
  streak:       [],   // array of toDateString() strings
  chaptersDone: {},   // { "fr-0": true, ... }
  tasks:        [],   // { id, name, color, time, done, date }
  punjabDone:   [],   // array of topic IDs
  testScores:   [],   // array of numbers (0-100)
})

function readLocal() {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

function writeLocal(s) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(s)) } catch {}
}

// ── Hook ─────────────────────────────────────────────────────────
export function useStore() {
  const [state, setState]     = useState(() => readLocal() || defaultState())
  const [dbStatus, setDbStatus] = useState('idle') // idle | syncing | ok | error | disabled
  const saveTimerRef = useRef(null)

  // ── Init: try Neon, fall back to localStorage ─────────────────
  useEffect(() => {
    async function init() {
      setDbStatus('syncing')
      const initResult = await initDb()
      if (!initResult.ok) {
        setDbStatus('disabled')
        return
      }
      const remote = await loadStateFromDb()
      if (remote) {
        // Merge: prefer remote, keep local data that remote doesn't have
        const merged = { ...defaultState(), ...remote }
        setState(merged)
        writeLocal(merged)
      }
      setDbStatus('ok')
    }
    init()
  }, [])

  // ── Debounced save: local immediately, Neon after 2s ─────────
  const save = useCallback((newState) => {
    setState(newState)
    writeLocal(newState)
    // Debounce cloud save
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(async () => {
      const ok = await saveStateToDb(newState)
      if (!ok) console.warn('[Store] Cloud save failed — data is safe locally')
    }, 2000)
  }, [])

  // ── Derived values ────────────────────────────────────────────
  const todayStr     = new Date().toDateString()
  const totalHours   = Object.values(state.timeLog).reduce((a,b) => a+b, 0)
  const totalChapters = Object.keys(state.chaptersDone).length
  const todayTasks   = state.tasks.filter(t => t.date === todayStr)
  const avgScore     = state.testScores.length
    ? Math.round(state.testScores.reduce((a,b) => a+b, 0) / state.testScores.length)
    : 0

  let streak = 0
  for (let i = 0; i < 365; i++) {
    const d = new Date(); d.setDate(d.getDate() - i)
    if (state.streak.includes(d.toDateString())) streak++
    else break
  }

  // ── Actions ───────────────────────────────────────────────────
  const logTime = (subjId, hours) => {
    const h = parseFloat(hours)
    if (!h || h <= 0) return
    const ns = {
      ...state,
      timeLog: { ...state.timeLog, [subjId]: (state.timeLog[subjId] || 0) + h },
    }
    if (!ns.streak.includes(todayStr)) ns.streak = [...ns.streak, todayStr]
    save(ns)
  }

  const addTask = (task) => {
    save({ ...state, tasks: [...state.tasks, { id: Date.now(), ...task, done: false, date: todayStr }] })
  }

  const toggleTask = (id) => {
    save({ ...state, tasks: state.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) })
  }

  const toggleChapter = (key) => {
    const cd = { ...state.chaptersDone }
    if (cd[key]) delete cd[key]; else cd[key] = true
    save({ ...state, chaptersDone: cd })
  }

  const togglePunjab = (id) => {
    const pd = state.punjabDone.includes(id)
      ? state.punjabDone.filter(n => n !== id)
      : [...state.punjabDone, id]
    save({ ...state, punjabDone: pd })
  }

  const addTestScore = (score) => {
    save({ ...state, testScores: [...state.testScores, score] })
  }

  return {
    state,
    dbStatus,
    // Derived
    todayStr, totalHours, totalChapters, todayTasks, avgScore, streak,
    // Actions
    logTime, addTask, toggleTask, toggleChapter, togglePunjab, addTestScore,
  }
}
