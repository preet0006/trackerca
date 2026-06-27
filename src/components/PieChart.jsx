import { useRef, useEffect } from 'react'
import { C } from '../lib/theme'

/**
 * Donut pie chart rendered on <canvas>.
 * @param {Array}  data   — [{ label, value, color }]
 * @param {number} size   — canvas width/height in px
 * @param {number} inner  — inner radius (donut hole)
 * @param {boolean} showLegend
 */
export default function PieChart({ data, size = 140, inner = 40, showLegend = true }) {
  const canvasRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx    = canvas.getContext('2d')
    const dpr    = window.devicePixelRatio || 1
    const s      = size * dpr
    canvas.width  = s
    canvas.height = s
    canvas.style.width  = size + 'px'
    canvas.style.height = size + 'px'
    ctx.scale(dpr, dpr)

    const cx = size / 2, cy = size / 2, r = size / 2 - 6
    ctx.clearRect(0, 0, size, size)

    const filtered = data.filter(d => d.value > 0)
    const total    = filtered.reduce((s, d) => s + d.value, 0) || 1

    if (!filtered.length) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fillStyle = C.surface3
      ctx.fill()
    } else {
      let angle = -Math.PI / 2
      filtered.forEach(d => {
        const slice = (d.value / total) * Math.PI * 2
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.arc(cx, cy, r, angle, angle + slice)
        ctx.closePath()
        ctx.fillStyle = d.color
        ctx.fill()
        // gap
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.arc(cx, cy, r, angle + slice - 0.01, angle + slice + 0.01)
        ctx.closePath()
        ctx.fillStyle = C.surface
        ctx.fill()
        angle += slice
      })
    }

    // Donut hole
    ctx.beginPath()
    ctx.arc(cx, cy, inner, 0, Math.PI * 2)
    ctx.fillStyle = C.surface
    ctx.fill()
  }, [data, size, inner])

  const filtered = data.filter(d => d.value > 0)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <canvas ref={canvasRef} style={{ flexShrink: 0 }} />
      {showLegend && (
        <div style={{ flex: 1 }}>
          {filtered.length === 0
            ? <div style={{ color: C.text3, fontSize: 12 }}>Log time to see chart!</div>
            : filtered.map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: 11 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                <div style={{ flex: 1, color: C.text2 }}>{d.label}</div>
                <div style={{ fontFamily: 'monospace', color: d.color, fontWeight: 500 }}>{d.value}h</div>
              </div>
            ))
          }
        </div>
      )}
    </div>
  )
}
