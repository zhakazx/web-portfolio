import { useEffect, useRef } from 'react'

/** Side of one dither dot, in CSS pixels. */
const DOT = 5
const FRAME_MS = 90
const INK = [241, 238, 232] as const

/* 8x8 Bayer matrix, as thresholds between 0 and 1 */
const BAYER = Array.from({ length: 64 }, (_, i) => {
  const x = i % 8
  const y = i >> 3
  let value = 0
  for (let bit = 0; bit < 3; bit++) {
    const bx = (x >> bit) & 1
    const by = (y >> bit) & 1
    value = value * 4 + ((bx ^ by) * 2 + by)
  }
  return (value + 0.5) / 64
})

/**
 * Ordered dither between the section above and the dark footer. After an ivory
 * section it dissolves downwards; after a dark one it is a band of drifting
 * light. Dots gather around the pointer.
 */
export default function Dither({ above }: { above: 'ivory' | 'noir' }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const box = boxRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!box || !canvas || !ctx) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: 0, pull: 0, over: false }
    let visible = false
    let raf = 0
    let last = 0

    const draw = (now: number) => {
      const { width: cols, height: rows } = canvas
      const time = still.matches ? 0 : now / 1000
      const image = ctx.createImageData(cols, rows)
      pointer.pull += ((pointer.over ? 1 : 0) - pointer.pull) * 0.18

      for (let y = 0; y < rows; y++) {
        const depth = y / (rows - 1)
        const middle = 4 * depth * (1 - depth)
        const base = above === 'ivory' ? 1.04 - 1.12 * depth : 0.3 * middle
        for (let x = 0; x < cols; x++) {
          const wave =
            Math.sin(x * 0.055 + time * 0.5) +
            Math.sin(x * 0.023 - time * 0.35 + y * 0.09) +
            Math.sin((x - y) * 0.041 + time * 0.25)
          let level = base + wave * 0.09 * middle
          if (pointer.pull > 0.01) {
            const dx = x - pointer.x
            const dy = y - pointer.y
            level += Math.exp(-(dx * dx + dy * dy) / 130) * 0.55 * pointer.pull
          }
          if (level <= BAYER[(y % 8) * 8 + (x % 8)]) continue
          const at = (y * cols + x) * 4
          image.data[at] = INK[0]
          image.data[at + 1] = INK[1]
          image.data[at + 2] = INK[2]
          image.data[at + 3] = 255
        }
      }
      ctx.putImageData(image, 0, 0)
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - last < FRAME_MS) return
      last = now
      draw(now)
    }

    const sync = () => {
      cancelAnimationFrame(raf)
      if (still.matches) draw(0)
      else if (visible) raf = requestAnimationFrame(loop)
    }

    const resize = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.ceil(box.clientWidth / DOT))
      canvas.height = Math.max(2, Math.ceil(box.clientHeight / DOT))
      canvas.style.width = `${canvas.width * DOT}px`
      canvas.style.height = `${canvas.height * DOT}px`
      draw(performance.now())
    })
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const move = (event: PointerEvent) => {
      const bounds = box.getBoundingClientRect()
      pointer.x = (event.clientX - bounds.left) / DOT
      pointer.y = (event.clientY - bounds.top) / DOT
      pointer.over = event.pointerType === 'mouse' && !still.matches
    }
    const leave = () => {
      pointer.over = false
    }

    resize.observe(box)
    watch.observe(box)
    still.addEventListener('change', sync)
    box.addEventListener('pointermove', move)
    box.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      resize.disconnect()
      watch.disconnect()
      still.removeEventListener('change', sync)
      box.removeEventListener('pointermove', move)
      box.removeEventListener('pointerleave', leave)
    }
  }, [above])

  return (
    <div ref={boxRef} className="dither" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
