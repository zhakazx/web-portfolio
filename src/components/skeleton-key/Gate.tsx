import * as React from 'react'
import { BlobArt, KeyArt, Scramble, SwooshArt, Typed, css } from './art'
import {
  skpClamp01,
  skpEase,
  skpFit,
  skpGlyph,
  skpHole,
  skpPad,
  skpPixels,
  skpSimulated,
  skpSplit,
  skpTagSize,
  skpToKey,
  skpVersion,
  skpZoomMax,
} from '@/lib/skeleton-key'

type Phase = 'fonts' | 'load' | 'settle' | 'insert' | 'turn' | 'open' | 'done'

const FONT_PROBES = [
  '500 1em "Space Grotesk"',
  '400 1em "Space Grotesk"',
  '400 1em "Fleur De Leah"',
  '500 1em "Caveat"',
  '400 1em "Space Mono"',
]

const FOCUS = { x: 630, y: 336 }
const HOLE = { x: 520, y: 354, r: 11 }
const REST = { x: 470, y: 506, r: 37, s: 1 }
const INSERT = { x: HOLE.x, y: HOLE.y, r: 0, s: 0.64 }
const KEY_TIP = { x: 70, y: 392 }
const SLIDE = 44

const MIN_LOAD_MS = 2400
const SETTLE_MS = 500
const INSERT_MS = 1180
const TURN_MS = 820
const OPEN_MS = 1500

const AT = {
  greet: 1,
  key: 6,
  sup: 14,
  mono: 24,
  tag: 33,
  script: 43,
  blob: 53,
  clock: 57,
  about: 64,
  sig: 78,
}

interface SkeletonKeyGateProps {
  greeting: string
  /** Split into pixel, ring and script lettering: "P·o·rt·folio" */
  word: string
  tags: Array<string>
  name: string
  about: Array<string>
  links: Array<string>
  signature: string
  release: string
  durationMs?: number
  /** The keyhole starts to grow and the page shows through it. */
  onOpen: () => void
  /** The gate is gone. */
  onComplete: () => void
}

export default function SkeletonKeyGate({
  greeting,
  word,
  tags,
  name,
  about,
  links,
  signature,
  release,
  durationMs = 2400,
  onOpen,
  onComplete,
}: SkeletonKeyGateProps) {
  const parts = skpSplit(word)
  const pixels = React.useMemo(
    () => skpPixels(skpGlyph(parts.pixel), 3, 40),
    [parts.pixel],
  )
  const scriptSize = Math.round(
    172 * Math.min(1, 5.4 / Math.max(1, Array.from(parts.script).length)),
  )

  const [phase, setPhase] = React.useState<Phase>('fonts')
  const [pct, setPct] = React.useState(0)
  const [tag, setTag] = React.useState(0)
  const [ready, setReady] = React.useState(false)
  const [drag, setDrag] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const [time, setTime] = React.useState({ h: 10, m: 10 })

  const gateRef = React.useRef(null as HTMLDivElement | null)
  const compRef = React.useRef(null as HTMLDivElement | null)
  const paperRef = React.useRef(null as SVGSVGElement | null)
  const keyRef = React.useRef(null as HTMLDivElement | null)
  const keyInRef = React.useRef(null as HTMLDivElement | null)
  const lightRef = React.useRef(null as SVGFEPointLightElement | null)
  const ringRef = React.useRef(null as SVGCircleElement | null)
  const callbacks = React.useRef({ onOpen, onComplete })
  callbacks.current = { onOpen, onComplete }
  const phaseRef = React.useRef(phase)
  phaseRef.current = phase
  const reducedRef = React.useRef(reduced)
  reducedRef.current = reduced

  const sim = React.useRef({
    shown: 0,
    t0: 0,
    phaseAt: 0,
    w: 0,
    h: 0,
    s: 1,
    key: { x: 760, y: -260, r: -70, s: 1, vx: 0, vy: 0, vr: 0, vs: 0 },
    grab: null as null | {
      id: number
      ox: number
      oy: number
      sx: number
      sy: number
      at: number
      moved: boolean
      lx: number
      ly: number
    },
    pointer: { x: 0, y: 0, on: false, nx: 0, ny: 0 },
    par: { x: 0, y: 0 },
    light: { x: 40, y: 60 },
    zoom: { z: 1, cx: FOCUS.x, cy: FOCUS.y },
  })

  React.useEffect(() => {
    const d = new Date()
    setTime({ h: d.getHours(), m: d.getMinutes() })
  }, [])

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  React.useEffect(() => {
    let live = true
    const go = () => {
      if (live) setPhase((p) => (p === 'fonts' ? 'load' : p))
    }
    const timer = setTimeout(go, 1600)
    Promise.all(
      FONT_PROBES.map((f) => document.fonts.load(f).catch(() => null)),
    ).then(go)
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [])

  React.useEffect(() => {
    const el = gateRef.current
    if (!el) return
    const measure = () => {
      const b = el.getBoundingClientRect()
      sim.current.w = b.width
      sim.current.h = b.height
      sim.current.s = skpFit(b.width, b.height)
      setReady(b.width > 0 && b.height > 0)
    }
    measure()
    const ro =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    if (ro) ro.observe(el)
    return () => {
      if (ro) ro.disconnect()
    }
  }, [])

  React.useEffect(() => {
    sim.current.phaseAt = performance.now()
    if (phase === 'load') sim.current.t0 = performance.now()
  }, [phase])

  const open = phase === 'open'
  React.useEffect(() => {
    if (open) callbacks.current.onOpen()
  }, [open])

  React.useEffect(() => {
    let t = 0
    const r = reduced
    if (phase === 'settle')
      t = window.setTimeout(() => setPhase(r ? 'open' : 'insert'), SETTLE_MS)
    else if (phase === 'insert')
      t = window.setTimeout(() => setPhase('turn'), INSERT_MS)
    else if (phase === 'turn')
      t = window.setTimeout(() => setPhase('open'), TURN_MS)
    else if (phase === 'open')
      t = window.setTimeout(
        () => {
          setPhase('done')
          callbacks.current.onComplete()
        },
        r ? 760 : OPEN_MS,
      )
    return () => window.clearTimeout(t)
  }, [phase, reduced])

  React.useEffect(() => {
    if (phase === 'done') return
    let raf = 0
    let last = performance.now()
    let shownInt = -1
    const tick = (now: number) => {
      const k = sim.current
      // The springs need small steps; progress follows the real clock, so a slow
      // device drops frames instead of waiting longer.
      const elapsed = (now - last) / 1000
      const dt = Math.min(0.034, elapsed)
      last = now
      const ph = phaseRef.current
      const red = reducedRef.current
      const el = now - k.phaseAt

      if (ph === 'load') {
        const target = skpSimulated((now - k.t0) / durationMs)
        const step = Math.min(
          (target - k.shown) * (1 - Math.pow(0.88, elapsed * 60)),
          (elapsed * 1000 * 100) / MIN_LOAD_MS,
        )
        k.shown = Math.max(k.shown, k.shown + step)
        if (target >= 100 && k.shown > 99.6) k.shown = 100
        if (k.shown >= 100) setPhase('settle')
      } else if (ph !== 'fonts') k.shown = 100
      const si = Math.floor(k.shown)
      if (si !== shownInt) {
        shownInt = si
        setPct(si)
      }
      if (ringRef.current)
        ringRef.current.style.strokeDashoffset = (
          1 - skpClamp01((k.shown - 6) / 90)
        ).toFixed(4)

      const t = now / 1000
      const key = k.key
      let tx = REST.x
      let ty = REST.y
      let tr = REST.r
      let ts = REST.s
      let stiff = 120
      let damp = 13
      const locked = ph === 'insert' || ph === 'turn' || ph === 'open'
      if (ph === 'fonts' || (ph === 'load' && k.shown < AT.key)) {
        tx = 760
        ty = -260
        tr = -70
      } else if (locked) {
        tx = INSERT.x
        ty = INSERT.y
        tr = INSERT.r
        ts = INSERT.s
        stiff = 190
        damp = 24
      } else if (!red) {
        ty += Math.sin(t * 1.3) * 5
        tr += Math.sin(t * 0.9) * 1.6
      }
      if (red) {
        key.x = tx
        key.y = ty
        key.r = tr
        key.s = ts
      } else if (k.grab) {
        const g = k.grab
        const nx = k.pointer.x - g.ox
        const ny = k.pointer.y - g.oy
        const vx = (nx - key.x) / Math.max(dt, 0.001)
        key.vx = vx
        key.vy = (ny - key.y) / Math.max(dt, 0.001)
        key.x += (nx - key.x) * 0.55
        key.y += (ny - key.y) * 0.55
        const want = REST.r + Math.max(-28, Math.min(28, vx * 0.03))
        key.vr += ((want - key.r) * 160 - key.vr * 16) * dt
        key.r += key.vr * dt
      } else {
        key.vx += ((tx - key.x) * stiff - key.vx * damp) * dt
        key.vy += ((ty - key.y) * stiff - key.vy * damp) * dt
        key.vr += ((tr - key.r) * stiff - key.vr * damp) * dt
        key.vs += ((ts - key.s) * stiff - key.vs * damp) * dt
        key.x += key.vx * dt
        key.y += key.vy * dt
        key.r += key.vr * dt
        key.s += key.vs * dt
      }
      const slide =
        ph === 'insert'
          ? skpEase((el - 640) / 440) * SLIDE
          : ph === 'turn' || ph === 'open'
            ? SLIDE
            : 0
      const turn =
        ph === 'turn' ? skpEase(el / 600) * 84 : ph === 'open' ? 84 : 0
      if (keyRef.current) {
        keyRef.current.style.transform =
          'translate(' +
          key.x.toFixed(2) +
          'px,' +
          (key.y + slide).toFixed(2) +
          'px) rotate(' +
          key.r.toFixed(2) +
          'deg) scale(' +
          key.s.toFixed(4) +
          ') translate(-70px,-392px)'
        keyRef.current.style.clipPath =
          slide > 0
            ? 'inset(-60px -60px ' +
              (8 + slide / key.s).toFixed(2) +
              'px -60px)'
            : 'none'
        keyRef.current.style.opacity = ph === 'fonts' ? '0' : '1'
      }
      if (keyInRef.current) {
        keyInRef.current.style.transform = turn
          ? 'perspective(640px) rotateY(' + turn.toFixed(2) + 'deg)'
          : 'none'
        keyInRef.current.style.filter = turn
          ? 'brightness(' + (1 - turn / 220).toFixed(3) + ')'
          : 'none'
      }

      let lx = 70 + Math.sin(t * 0.8) * 120
      let ly = 140 + Math.cos(t * 0.55) * 170
      if (k.pointer.on) {
        const p = skpToKey(
          k.pointer.x,
          k.pointer.y,
          key.x,
          key.y + slide,
          key.r,
          key.s,
          KEY_TIP.x,
          KEY_TIP.y,
        )
        lx = p.x
        ly = p.y
      }
      k.light.x += (lx - k.light.x) * 0.12
      k.light.y += (ly - k.light.y) * 0.12
      if (lightRef.current) {
        lightRef.current.setAttribute('x', k.light.x.toFixed(1))
        lightRef.current.setAttribute('y', k.light.y.toFixed(1))
      }

      const z0 = skpZoomMax(k.w, k.h, k.s, HOLE.r)
      if (ph === 'open' && !red) {
        const p = skpClamp01(el / (OPEN_MS - 120))
        const e = skpEase(p)
        const zt = Math.exp(Math.log(z0) * Math.pow(p, 1.7))
        k.zoom.z = zt
        k.zoom.cx = HOLE.x - ((HOLE.x - FOCUS.x) * (1 - e)) / zt
        k.zoom.cy = HOLE.y - ((HOLE.y - FOCUS.y) * (1 - e)) / zt
      } else {
        k.zoom.z = 1
        k.zoom.cx = FOCUS.x
        k.zoom.cy = FOCUS.y
      }
      const sz = k.s * k.zoom.z
      if (compRef.current && k.w) {
        compRef.current.style.transform =
          'translate(' +
          (k.w / 2).toFixed(2) +
          'px,' +
          (k.h / 2).toFixed(2) +
          'px) scale(' +
          sz.toFixed(5) +
          ') translate(' +
          (-k.zoom.cx).toFixed(3) +
          'px,' +
          (-k.zoom.cy).toFixed(3) +
          'px)'
        k.par.x += ((red ? 0 : k.pointer.nx) - k.par.x) * 0.08
        k.par.y += ((red ? 0 : k.pointer.ny) - k.par.y) * 0.08
        compRef.current.style.setProperty('--skp-px', k.par.x.toFixed(4))
        compRef.current.style.setProperty('--skp-py', k.par.y.toFixed(4))
      }
      if (paperRef.current && k.w) {
        const vw = k.w / sz
        const vh = k.h / sz
        paperRef.current.setAttribute(
          'viewBox',
          (k.zoom.cx - vw / 2).toFixed(4) +
            ' ' +
            (k.zoom.cy - vh / 2).toFixed(4) +
            ' ' +
            vw.toFixed(4) +
            ' ' +
            vh.toFixed(4),
        )
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase, durationMs])

  const toBoard = (e: React.PointerEvent) => {
    const g = gateRef.current
    const k = sim.current
    if (!g) return { x: 0, y: 0 }
    const b = g.getBoundingClientRect()
    const sz = k.s * k.zoom.z
    return {
      x: k.zoom.cx + (e.clientX - b.left - b.width / 2) / sz,
      y: k.zoom.cy + (e.clientY - b.top - b.height / 2) / sz,
    }
  }
  const onMove = (e: React.PointerEvent) => {
    const k = sim.current
    const p = toBoard(e)
    k.pointer.x = p.x
    k.pointer.y = p.y
    k.pointer.on = e.pointerType === 'mouse' || !!k.grab
    if (k.w) {
      const b = gateRef.current!.getBoundingClientRect()
      k.pointer.nx = ((e.clientX - b.left) / b.width) * 2 - 1
      k.pointer.ny = ((e.clientY - b.top) / b.height) * 2 - 1
    }
    if (k.grab && Math.hypot(e.clientX - k.grab.sx, e.clientY - k.grab.sy) > 6)
      k.grab.moved = true
  }
  const onLeave = () => {
    const k = sim.current
    if (k.grab) return
    k.pointer.on = false
    k.pointer.nx = 0
    k.pointer.ny = 0
  }
  const canGrab = (ph: string) => ph === 'load' || ph === 'settle'
  const onKeyDown = (e: React.PointerEvent) => {
    const k = sim.current
    if (reduced || !canGrab(phaseRef.current) || k.shown < AT.key) return
    e.preventDefault()
    e.stopPropagation()
    const p = toBoard(e)
    k.pointer.x = p.x
    k.pointer.y = p.y
    k.pointer.on = true
    k.grab = {
      id: e.pointerId,
      ox: p.x - k.key.x,
      oy: p.y - k.key.y,
      sx: e.clientX,
      sy: e.clientY,
      at: performance.now(),
      moved: false,
      lx: p.x,
      ly: p.y,
    }
    try {
      gateRef.current?.setPointerCapture(e.pointerId)
    } catch {}
    setDrag(true)
  }
  const onUp = (e: React.PointerEvent) => {
    const k = sim.current
    const g = k.grab
    if (!g || g.id !== e.pointerId) return
    k.grab = null
    setDrag(false)
    if (e.pointerType !== 'mouse') k.pointer.on = false
    if (!g.moved) k.key.vr += 420 * (Math.random() > 0.5 ? 1 : -1)
  }

  const done = phase === 'done'
  const loading = phase === 'fonts' || phase === 'load'
  const lock = phase === 'insert' || phase === 'turn' || phase === 'open'
  const on = (at: number) => phase !== 'fonts' && pct >= at
  const pixelsOn = phase !== 'fonts'
  const verDone = !loading
  const status = loading
    ? 'Loading — ' + skpPad(pct) + '%'
    : lock
      ? 'Unlocking'
      : 'Ready — 100%'

  return (
    <div className="skp-root noir">
      {done ? null : (
        <div
          ref={gateRef}
          className="skp-gate"
          data-phase={phase}
          data-lock={lock}
          data-drag={drag}
          data-reduced={reduced}
          role="progressbar"
          aria-label={'Loading ' + name + ' — ' + word}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <svg
            ref={paperRef}
            className="skp-paper"
            viewBox="0 0 1200 680"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="var(--skp-paper)"
              fillRule="evenodd"
              d={'M-30000 -30000 H30000 V30000 H-30000 Z ' + skpHole(0)}
            />
            <path
              className="skp-cap"
              fill="var(--skp-paper)"
              d={skpHole(1.2)}
            />
            <path className="skp-plug" d={skpHole(0)} />
          </svg>

          <div
            ref={compRef}
            className="skp-comp"
            data-ready={ready && phase !== 'fonts'}
            aria-hidden="true"
          >
            <div className="skp-shake">
              <div
                className="skp-abs skp-greet skp-par skp-dim"
                data-on={on(AT.greet)}
                style={css({ '--d': 6 })}
              >
                <Typed text={greeting} />
              </div>

              <div
                className="skp-abs skp-ver skp-par skp-dim"
                data-done={verDone}
                style={css({ '--d': 10 })}
              >
                <div className="skp-ver-num">
                  <span key={skpVersion(pct, release)}>
                    {phase === 'fonts'
                      ? ''
                      : skpVersion(verDone ? 100 : pct, release)}
                  </span>
                </div>
                <svg viewBox="0 0 148 90" aria-hidden="true">
                  <path
                    pathLength={1}
                    d="M118 22 C96 4 34 6 18 30 C2 56 40 80 84 76 C126 72 146 50 132 28 C124 16 104 10 88 12"
                  />
                </svg>
              </div>

              <div
                className="skp-abs skp-pixel skp-par skp-dim"
                style={css({ '--d': 14 })}
              >
                {pixels.map((p, i) => (
                  <span
                    key={i}
                    className="skp-px"
                    data-on={pixelsOn && pct >= p.at}
                    style={{ left: p.col * 30 + 'px', top: p.row * 30 + 'px' }}
                  />
                ))}
              </div>

              {parts.sup ? (
                <div
                  className="skp-abs skp-sup skp-par skp-dim"
                  data-on={on(AT.sup)}
                  style={css({ '--d': 18 })}
                >
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    {parts.sup.toLowerCase() === 'o' ? (
                      <circle
                        cx="32"
                        cy="32"
                        r="19"
                        pathLength={1}
                        transform="rotate(-90 32 32)"
                      />
                    ) : (
                      <text x="32" y="50" textAnchor="middle">
                        {parts.sup}
                      </text>
                    )}
                  </svg>
                </div>
              ) : null}

              <div
                className="skp-abs skp-dial skp-par"
                data-on={on(AT.mono)}
                style={css({ '--d': 9 })}
              >
                <svg viewBox="0 0 240 240" aria-hidden="true">
                  <g className="skp-dial-rot">
                    <circle
                      className="skp-ring-ghost"
                      cx="120"
                      cy="120"
                      r="76"
                    />
                    <circle
                      ref={ringRef}
                      className="skp-ring"
                      cx="120"
                      cy="120"
                      r="76"
                      pathLength={1}
                      strokeDasharray="1"
                      strokeDashoffset="1"
                      transform="rotate(-90 120 120)"
                    />
                    <g className="skp-ticks">
                      {Array.from({ length: 24 }, (_, i) => {
                        const a = (i / 24) * Math.PI * 2
                        const r1 = i % 6 === 0 ? 84 : 87
                        return (
                          <line
                            key={i}
                            x1={(120 + Math.cos(a) * r1).toFixed(2)}
                            y1={(120 + Math.sin(a) * r1).toFixed(2)}
                            x2={(120 + Math.cos(a) * 92).toFixed(2)}
                            y2={(120 + Math.sin(a) * 92).toFixed(2)}
                            style={{ transitionDelay: i * 18 + 'ms' }}
                          />
                        )
                      })}
                    </g>
                  </g>
                  <text
                    className="skp-mono"
                    x="120"
                    y="147"
                    textAnchor="middle"
                  >
                    {parts.mono}
                  </text>
                </svg>
              </div>

              <div
                className="skp-abs skp-tag skp-par skp-dim"
                data-on={on(AT.tag)}
                style={css({ '--d': 22 })}
                onClick={() => setTag((x) => (x + 1) % tags.length)}
              >
                <SwooshArt />
                <div className="skp-pill">
                  <span
                    key={tag}
                    style={{ fontSize: skpTagSize(tags[tag % tags.length]) }}
                  >
                    {tags[tag % tags.length]}
                  </span>
                </div>
              </div>

              <div
                className="skp-abs skp-script skp-par skp-dim"
                data-on={on(AT.script)}
                style={css({
                  '--d': 12,
                  '--skp-script-size': scriptSize + 'px',
                })}
              >
                <div className="skp-script-in">{parts.script}</div>
              </div>

              <div
                className="skp-abs skp-blob skp-par skp-dim"
                data-on={on(AT.blob)}
                data-clock={on(AT.clock)}
                style={css({ '--d': 20 })}
              >
                <BlobArt pct={pct} time={time} />
              </div>

              <div
                className="skp-abs skp-about skp-par skp-dim"
                data-on={on(AT.about)}
                style={css({ '--d': 8 })}
              >
                {about.map((line, i) => {
                  const lead = i === 0 ? 'about/ ' : ''
                  const typedBefore =
                    'about/ '.length + about.slice(0, i).join('').length
                  return (
                    <div key={i}>
                      {lead ? (
                        <i>
                          <Typed text={lead} />
                        </i>
                      ) : null}
                      <Typed text={line} delay={typedBefore * 32 + i * 140} />
                      {i === about.length - 1 ? (
                        <span className="skp-caret" />
                      ) : null}
                    </div>
                  )
                })}
              </div>

              <div
                className="skp-abs skp-sig skp-par skp-dim"
                data-on={on(AT.sig)}
                style={css({ '--d': 5 })}
              >
                <Scramble text={signature} on={on(AT.sig)} />
              </div>

              <div className="skp-keylayer" data-lift={drag}>
                <div ref={keyRef} className="skp-key" style={{ opacity: 0 }}>
                  <div
                    ref={keyInRef}
                    className="skp-key-in"
                    onPointerDown={onKeyDown}
                  >
                    <KeyArt lightRef={lightRef} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="skp-grain" aria-hidden="true" />

          <div className="skp-hud" aria-hidden="true">
            <span>{status}</span>
            <span
              className="skp-hud-hint"
              data-off={!loading || pct < AT.key + 4 || reduced}
            >
              Grab the key ↗
            </span>
            <span className="skp-hud-links">{links.join('  ·  ')}</span>
          </div>
        </div>
      )}
      {lock || done ? null : (
        <button
          type="button"
          className="skp-skip"
          onClick={() => setPhase('open')}
        >
          Skip intro
        </button>
      )}
    </div>
  )
}
