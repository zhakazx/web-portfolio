import { useEffect, useState } from 'react'
import { useInView } from '@/components/Lettering'
import { pixelPath } from '@/lib/skeleton-key'

/* Every lettering style the site uses, drawn on the same baseline */
const faces = {
  pixel: (char: string) => (
    <path d={pixelPath(char, 14, 50, 56)} shapeRendering="crispEdges" />
  ),
  script: (char: string) => (
    <text {...middle} fontSize="205" fontFamily="var(--skp-script-face)">
      {char}
    </text>
  ),
  ring: (char: string) => (
    <g fill="none" stroke="currentColor">
      <circle cx="50" cy="62" r="47" strokeWidth="2.6" />
      <text
        x="50"
        y="82"
        textAnchor="middle"
        fontSize="80"
        fontWeight="500"
        strokeWidth="2.2"
        fontFamily="var(--skp-grotesk)"
      >
        {char}
      </text>
    </g>
  ),
  bold: (char: string) => (
    <text
      {...middle}
      fontSize="150"
      fontWeight="700"
      fontFamily="var(--skp-grotesk)"
    >
      {char}
    </text>
  ),
  hand: (char: string) => (
    <text
      {...middle}
      fontSize="190"
      fontWeight="500"
      fontFamily="var(--skp-hand)"
    >
      {char}
    </text>
  ),
  mono: (char: string) => (
    <text {...middle} fontSize="150" fontFamily="var(--skp-mono)">
      {char}
    </text>
  ),
}

const middle = { x: 50, y: 105, textAnchor: 'middle' as const }

type Face = keyof typeof faces
const order = Object.keys(faces) as Array<Face>

const letters: Array<{ char: string; face: Face }> = [
  { char: 'z', face: 'pixel' },
  { char: 'h', face: 'script' },
  { char: 'a', face: 'ring' },
  { char: 'k', face: 'bold' },
  { char: 'a', face: 'hand' },
  { char: 'z', face: 'mono' },
  { char: 'x', face: 'pixel' },
]

const SPINS = 6

/** The handle, one lettering style per letter. Pointing at one changes it. */
export default function Signature() {
  const [ref, seen] = useInView<HTMLDivElement>()
  /* How many styles each letter is away from its own */
  const [shift, setShift] = useState<Array<number>>(() => letters.map(() => 0))

  const next = (at: number) =>
    setShift((all) => all.map((value, i) => (i === at ? value + 1 : value)))

  /* On arrival the letters riffle through the styles and settle in turn */
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let step = 0
    const id = window.setInterval(() => {
      step += 1
      setShift(letters.map((_, i) => Math.min(0, step - SPINS - i * 2)))
      if (step >= SPINS + letters.length * 2) window.clearInterval(id)
    }, 90)
    return () => window.clearInterval(id)
  }, [seen])

  return (
    <div ref={ref} className="signature" aria-hidden="true">
      {letters.map(({ char, face }, i) => {
        const count = order.length
        const index = (order.indexOf(face) + shift[i]) % count
        const current = order[(index + count) % count]
        return (
          <svg
            key={i}
            viewBox="0 0 100 130"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') next(i)
            }}
            onClick={() => next(i)}
          >
            <rect width="100" height="130" fill="none" pointerEvents="all" />
            <g key={current}>{faces[current](char)}</g>
          </svg>
        )
      })}
    </div>
  )
}
