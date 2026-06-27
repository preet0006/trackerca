import { C } from '../lib/theme'

// ── Badge ────────────────────────────────────────────────────────
export const Badge = ({ children, color = C.gold }) => (
  <span style={{
    background: color + '22', color, padding: '2px 10px',
    borderRadius: 20, fontSize: 10, fontWeight: 600,
    letterSpacing: 1, textTransform: 'uppercase', flexShrink: 0,
  }}>
    {children}
  </span>
)

// ── Card ─────────────────────────────────────────────────────────
export const Card = ({ children, style = {}, glow, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: C.surface,
      border: `1px solid ${glow ? glow + '44' : C.border}`,
      borderRadius: 16, padding: 20,
      position: 'relative', overflow: 'hidden',
      boxShadow: glow ? `0 0 30px ${glow}11` : 'none',
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }}
  >
    {children}
  </div>
)

// ── CardTitle ────────────────────────────────────────────────────
export const CardTitle = ({ children }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
    <div style={{ width: 3, height: 12, background: C.gold, borderRadius: 2 }} />
    <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: C.text2 }}>
      {children}
    </span>
  </div>
)

// ── ProgressBar ──────────────────────────────────────────────────
export const ProgressBar = ({ pct, color }) => (
  <div style={{ height: 6, background: C.surface2, borderRadius: 6, overflow: 'hidden' }}>
    <div style={{
      height: '100%', width: `${Math.min(pct, 100)}%`,
      background: `linear-gradient(90deg,${color}99,${color})`,
      borderRadius: 6, transition: 'width 0.8s cubic-bezier(0.4,0,0.2,1)',
    }} />
  </div>
)

// ── Spinner ──────────────────────────────────────────────────────
export const Spinner = ({ size = 14, color = C.purple }) => (
  <span style={{
    display: 'inline-block', width: size, height: size,
    border: `2px solid ${color}44`, borderTopColor: color,
    borderRadius: '50%', animation: 'spin 0.7s linear infinite',
    verticalAlign: 'middle', marginRight: 6,
  }} />
)

// ── Button ───────────────────────────────────────────────────────
export const Btn = ({ children, onClick, disabled, variant = 'gold', style = {} }) => {
  const bg = {
    gold:   `linear-gradient(135deg,${C.gold},${C.goldDark})`,
    purple: `linear-gradient(135deg,${C.purple},${C.blue})`,
    ghost:  C.surface2,
  }[variant]
  const col = variant === 'ghost' ? C.text : (variant === 'gold' ? C.ink : '#fff')
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: bg, color: col, border: variant === 'ghost' ? `1px solid ${C.border}` : 'none',
        borderRadius: 10, padding: '10px 16px', fontSize: 13, fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.6 : 1,
        transition: 'opacity 0.2s', ...style,
      }}
    >
      {children}
    </button>
  )
}

// ── Input ────────────────────────────────────────────────────────
export const Input = ({ style = {}, ...props }) => (
  <input
    {...props}
    style={{
      background: C.surface2, border: `1px solid ${C.border}`,
      borderRadius: 10, padding: '10px 12px', color: C.text,
      fontSize: 13, outline: 'none', width: '100%',
      boxSizing: 'border-box', ...style,
    }}
  />
)

// ── Select ───────────────────────────────────────────────────────
export const Select = ({ children, style = {}, ...props }) => (
  <select
    {...props}
    style={{
      background: C.surface2, border: `1px solid ${C.border}`,
      borderRadius: 10, padding: '10px 12px', color: C.text,
      fontSize: 13, outline: 'none', ...style,
    }}
  >
    {children}
  </select>
)

// ── AIPulse badge ────────────────────────────────────────────────
export const AIBadge = ({ label = 'AI Tutor' }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    background: 'rgba(177,133,255,0.15)', color: C.purple,
    padding: '3px 10px', borderRadius: 20, fontSize: 10,
    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10,
  }}>
    <div style={{ width: 6, height: 6, background: C.purple, borderRadius: '50%', animation: 'pulse 1.5s infinite' }} />
    {label}
  </div>
)

// ── BottomSheet modal ────────────────────────────────────────────
export const BottomSheet = ({ open, onClose, children, title }) => {
  if (!open) return null
  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)', zIndex: 200, display: 'flex', alignItems: 'flex-end' }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ background: C.surface, border: `1px solid rgba(245,200,66,0.2)`, borderRadius: '20px 20px 0 0', padding: '24px 20px', width: '100%', maxHeight: '88vh', overflowY: 'auto' }}
      >
        {title && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div style={{ fontFamily: 'Georgia,serif', fontSize: 17, fontWeight: 700 }}>{title}</div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: C.text2, fontSize: 22, cursor: 'pointer', lineHeight: 1 }}>✕</button>
          </div>
        )}
        {children}
      </div>
    </div>
  )
}

// ── AI Chat Box ──────────────────────────────────────────────────
export const AIChatBox = ({ response, loading, onAsk, placeholder, chips = [], badgeLabel }) => {
  const [input, setInput] = useState('')

  const handleAsk = (q) => {
    const query = q || input.trim()
    if (!query) return
    onAsk(query)
    setInput('')
  }

  return (
    <div>
      {badgeLabel && <AIBadge label={badgeLabel} />}
      <div style={{ fontSize: 13, lineHeight: 1.8, color: C.text, minHeight: 60, marginBottom: 12, whiteSpace: 'pre-wrap', animation: 'fadeUp 0.3s ease' }}>
        {loading ? <><Spinner /> Thinking...</> : response}
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAsk()}
          placeholder={placeholder}
          style={{ flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(177,133,255,0.2)' }}
        />
        <Btn onClick={() => handleAsk()} disabled={loading} variant="purple">Ask ✨</Btn>
      </div>
      {chips.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {chips.map(q => (
            <div key={q} onClick={() => handleAsk(q)} style={{ background: C.surface2, border: '1px solid rgba(177,133,255,0.15)', borderRadius: 20, padding: '4px 12px', fontSize: 11, color: C.text2, cursor: 'pointer' }}>
              {q}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Need useState in AIChatBox
import { useState } from 'react'
