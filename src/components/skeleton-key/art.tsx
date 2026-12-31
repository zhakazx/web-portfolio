import * as React from 'react'
import { skpEase } from '@/lib/skeleton-key'

export const SILVER = {
  stops: [
    '#2c3036',
    '#7d838c',
    '#d4d8de',
    '#ffffff',
    '#c9ced5',
    '#8b9199',
    '#40454c',
  ],
  light: '#ffffff',
}

export function css(o: { [k: string]: string | number }) {
  return o as React.CSSProperties
}

export const GOLD = {
  stops: [
    '#4a2c06',
    '#9c6a1a',
    '#e9bf55',
    '#fff1b8',
    '#f0c75e',
    '#b07d24',
    '#6b440c',
  ],
  light: '#fff3d1',
}

/** Rounds a flat shape into lit metal. */
export function MetalFilter({
  id,
  light,
  lightRef,
}: {
  id: string
  light: string
  lightRef?: React.Ref<SVGFEPointLightElement>
}) {
  return (
    <filter
      id={id}
      x="-20%"
      y="-10%"
      width="140%"
      height="120%"
      colorInterpolationFilters="sRGB"
    >
      <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b" />
      <feSpecularLighting
        in="b"
        surfaceScale="5.5"
        specularConstant="1.25"
        specularExponent="22"
        lightingColor={light}
        result="s"
      >
        <fePointLight ref={lightRef} x="40" y="60" z="150" />
      </feSpecularLighting>
      <feComposite in="s" in2="SourceAlpha" operator="in" result="s2" />
      <feDiffuseLighting
        in="b"
        surfaceScale="4"
        diffuseConstant="1.05"
        lightingColor="#ffffff"
        result="d"
      >
        <feDistantLight azimuth="235" elevation="48" />
      </feDiffuseLighting>
      <feComposite in="d" in2="SourceAlpha" operator="in" result="d2" />
      <feBlend in="SourceGraphic" in2="d2" mode="multiply" result="m" />
      <feComposite
        in="m"
        in2="s2"
        operator="arithmetic"
        k1="0"
        k2="1"
        k3="1"
        k4="0"
      />
    </filter>
  )
}

export function KeyArt({
  lightRef,
}: {
  lightRef?: React.Ref<SVGFEPointLightElement>
}) {
  const uid = 'skp' + React.useId().replace(/[^a-zA-Z0-9]/g, '')
  const g = uid + 'g'
  const sh = uid + 's'
  const f = uid + 'f'
  const st = SILVER.stops
  return (
    <svg viewBox="0 0 140 400" aria-hidden="true" style={{ maxWidth: 'none' }}>
      <defs>
        <linearGradient
          id={g}
          gradientUnits="userSpaceOnUse"
          x1="10"
          y1="10"
          x2="130"
          y2="150"
        >
          {st.map((c, i) => (
            <stop
              key={i}
              offset={(i / (st.length - 1)).toFixed(3)}
              stopColor={c}
            />
          ))}
        </linearGradient>
        <linearGradient
          id={sh}
          gradientUnits="userSpaceOnUse"
          x1="60"
          y1="0"
          x2="80"
          y2="0"
        >
          <stop offset="0" stopColor={st[1]} />
          <stop offset=".3" stopColor={st[3]} />
          <stop offset=".55" stopColor={st[2]} />
          <stop offset="1" stopColor={st[6]} />
        </linearGradient>
        <MetalFilter id={f} light={SILVER.light} lightRef={lightRef} />
      </defs>
      <g className="skp-key-hit" filter={'url(#' + f + ')'}>
        <path
          d="M60 128 L52.9 109.4 A30 30 0 1 1 45.4 55.2 A30 30 0 1 1 94.6 55.2 A30 30 0 1 1 87.1 109.4 L80 128"
          fill="none"
          stroke={'url(#' + g + ')'}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M70 26 C80 44 84 68 70 100 C56 68 60 44 70 26 Z"
          fill={'url(#' + g + ')'}
        />
        <path
          d="M66 98 C58 76 42 70 33 82 C27 92 37 104 47 96 C46 103 54 107 66 103 Z"
          fill={'url(#' + g + ')'}
        />
        <path
          d="M74 98 C82 76 98 70 107 82 C113 92 103 104 93 96 C94 103 86 107 74 103 Z"
          fill={'url(#' + g + ')'}
        />
        <rect
          x="52"
          y="97"
          width="36"
          height="9"
          rx="3.5"
          fill={'url(#' + g + ')'}
        />
        <path d="M62 106 L70 121 L78 106 Z" fill={'url(#' + g + ')'} />
        <circle cx="70" cy="66" r="3.4" fill={'url(#' + g + ')'} />
        <rect
          x="54"
          y="124"
          width="32"
          height="9"
          rx="4.5"
          fill={'url(#' + g + ')'}
        />
        <rect
          x="59"
          y="134"
          width="22"
          height="11"
          rx="5.5"
          fill={'url(#' + g + ')'}
        />
        <rect
          x="52"
          y="146"
          width="36"
          height="8"
          rx="4"
          fill={'url(#' + g + ')'}
        />
        <rect
          x="62"
          y="152"
          width="16"
          height="238"
          rx="7"
          fill={'url(#' + sh + ')'}
        />
        <rect
          x="58"
          y="246"
          width="24"
          height="8"
          rx="4"
          fill={'url(#' + g + ')'}
        />
        <rect
          x="59"
          y="292"
          width="22"
          height="6"
          rx="3"
          fill={'url(#' + g + ')'}
        />
        <path
          d="M76 316 H112 Q114 316 114 318 V330 H103 V341 H117 Q119 341 119 343 V357 H106 V366 H111 Q113 366 113 368 V382 Q113 386 109 386 H76 Z"
          fill={'url(#' + g + ')'}
        />
      </g>
    </svg>
  )
}

export function SwooshArt() {
  return (
    <svg className="skp-tag-swoosh" viewBox="0 0 210 150" aria-hidden="true">
      <path d="M48 14 H170 C192 14 210 31 210 52 C210 70 198 84 182 89 C160 97 142 104 128 118 C116 130 112 142 108 149 C104 132 112 110 128 96 C134 91 140 88 146 86 H48 C28 86 12 70 12 50 C12 30 28 14 48 14 Z" />
    </svg>
  )
}

export function BlobArt({
  pct,
  time,
}: {
  pct: number
  time: { h: number; m: number }
}) {
  const k = skpEase(pct / 100)
  const m = (360 + time.m * 6) * k
  const h = ((time.h % 12) * 30 + time.m * 0.5) * k
  return (
    <svg viewBox="0 0 220 150" aria-hidden="true">
      <path
        className="skp-blob-ink"
        d="M30 8 C46 4 58 14 54 30 C48 56 58 92 98 104 C136 115 176 104 204 82 C214 74 222 84 214 96 C186 134 124 150 76 134 C30 118 8 80 10 46 C11 26 18 11 30 8 Z"
      />
      <g className="skp-clock">
        <circle cx="112" cy="96" r="34" />
        <circle cx="112" cy="96" r="24" />
        <line
          className="skp-hand"
          x1="112"
          y1="96"
          x2="112"
          y2="82"
          style={{
            transformOrigin: '112px 96px',
            transform: 'rotate(' + h + 'deg)',
          }}
        />
        <g
          style={{
            transformOrigin: '112px 96px',
            transform: 'rotate(' + m + 'deg)',
          }}
        >
          <line
            className="skp-hand skp-hand-m"
            x1="112"
            y1="96"
            x2="112"
            y2="77"
            style={{ transformOrigin: '112px 96px' }}
          />
        </g>
      </g>
    </svg>
  )
}

export function Scramble({ text, on }: { text: string; on: boolean }) {
  const chars = Array.from(text)
  const [tick, setTick] = React.useState(-1)
  React.useEffect(() => {
    if (!on) {
      setTick(-1)
      return
    }
    let k = 0
    setTick(0)
    const id = window.setInterval(() => {
      k += 1
      setTick(k)
      if (k > chars.length + 8) window.clearInterval(id)
    }, 55)
    return () => window.clearInterval(id)
  }, [on, text, chars.length])
  const pool = 'abcdefghijklmnopqrstuvwxyz*/#'
  return (
    <>
      {chars.map((c, i) => {
        const locked = tick - 8 >= i
        const shown =
          locked || tick < 0 ? c : pool[(i * 7 + tick * 13) % pool.length]
        return (
          <span key={i} data-locked={locked || tick < 0}>
            {shown}
          </span>
        )
      })}
    </>
  )
}

export function Typed({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span
          key={i}
          className="skp-ch"
          style={{ transitionDelay: delay + i * 32 + 'ms' }}
        >
          {c}
        </span>
      ))}
    </>
  )
}
