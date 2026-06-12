import { useRef, useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'

/**
 * Interactive drag-to-reveal comparison.
 *
 * Renders the same photo twice, both filling the frame: the "before"
 * layer has a CSS filter applied to simulate a dull, unprotected
 * finish (flat contrast, desaturated, slight haze), while the "after"
 * layer shows the true photo of the completed detail. The "before"
 * layer is clipped with `clip-path` so dragging the handle reveals
 * more or less of the "after" result underneath.
 *
 * To use real before/after photo pairs later, swap `afterSrc` for the
 * finished photo and `beforeSrc` for an actual "before" photo, and
 * remove the `beforeFilter` style.
 */
export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Before',
  afterLabel = 'After',
  beforeFilter = 'grayscale(0.35) brightness(0.78) contrast(0.92) saturate(0.75) blur(0.3px)',
  alt = 'Vehicle before and after detailing comparison',
}) {
  const containerRef = useRef(null)
  const [position, setPosition] = useState(50)
  const dragging = useRef(false)

  const updatePosition = useCallback((clientX) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return
      const clientX = e.touches ? e.touches[0].clientX : e.clientX
      updatePosition(clientX)
    }
    const onUp = () => {
      dragging.current = false
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('touchmove', onMove)
    window.addEventListener('touchend', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onUp)
    }
  }, [updatePosition])

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] sm:aspect-[16/10] w-full select-none overflow-hidden rounded-2xl border border-white/[0.08] shadow-chrome touch-none"
      onMouseDown={(e) => {
        dragging.current = true
        updatePosition(e.clientX)
      }}
      onTouchStart={(e) => {
        dragging.current = true
        updatePosition(e.touches[0].clientX)
      }}
    >
      {/* After (full, base layer) */}
      <img src={afterSrc} alt={alt} className="absolute inset-0 h-full w-full object-cover" draggable={false} />

      {/* Before (clipped layer, same size as base, revealed left of handle) */}
      <img
        src={beforeSrc}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          filter: beforeFilter,
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
        draggable={false}
      />

      {/* Labels */}
      <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink-950/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest2 text-silver-300 backdrop-blur-sm">
        {beforeLabel}
      </div>
      <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-ink-950/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest2 text-silver-300 backdrop-blur-sm">
        {afterLabel}
      </div>

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${position}%` }}>
        <div className="absolute inset-y-0 -translate-x-1/2 w-px bg-white/70" />
        <motion.div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink-950 shadow-chrome"
          whileHover={{ scale: 1.06 }}
        >
          <MoveHorizontal size={18} strokeWidth={2.5} />
        </motion.div>
      </div>
    </div>
  )
}
