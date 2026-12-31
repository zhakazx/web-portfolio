import { useId, useState } from 'react'
import type { ReactNode, Ref } from 'react'
import { useInView } from '@/components/Lettering'
import { GOLD, MetalFilter, SILVER, css } from '@/components/skeleton-key/art'
import { pixelPath } from '@/lib/skeleton-key'

/* 24 lobes, one for each tick around the lock */
const edge = `${Array.from({ length: 24 }, (_, i) => {
  const at = (step: number, r: number) => {
    const a = (step / 24) * Math.PI * 2
    return `${(80 + Math.cos(a) * r).toFixed(2)} ${(80 + Math.sin(a) * r).toFixed(2)}`
  }
  return `${i === 0 ? `M${at(0, 73)}` : ''}Q${at(i + 0.5, 84)} ${at(i + 1, 73)}`
}).join('')}Z`

const emblems = {
  first: <path d={pixelPath('1', 9.5, 80, 80)} />,
  /* The fleur-de-lis from the key's bow */
  fleur: (
    <g transform="translate(80 82) scale(.92) translate(-70 -66)">
      <path d="M70 26C80 44 84 68 70 100C56 68 60 44 70 26Z" />
      <path d="M66 98C58 76 42 70 33 82C27 92 37 104 47 96C46 103 54 107 66 103Z" />
      <path d="M74 98C82 76 98 70 107 82C113 92 103 104 93 96C94 103 86 107 74 103Z" />
      <rect x="52" y="97" width="36" height="9" rx="3.5" />
    </g>
  ),
  year: <path d={pixelPath('2022', 3.6, 80, 80)} />,
}

interface MedalProps {
  metal: 'gold' | 'silver'
  emblem: 'first' | 'fleur'
  label: string
  lightRef: Ref<SVGFEPointLightElement>
  /** Holds the medal back while the gate is still shut. */
  on?: boolean
}

export default function Medal({
  metal,
  emblem,
  label,
  lightRef,
  on = true,
}: MedalProps) {
  const [ref, seen] = useInView<HTMLDivElement>()
  const [turns, setTurns] = useState(0)
  const id = `medal${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const { stops, light } = metal === 'gold' ? GOLD : SILVER
  const lit = `url(#${id}-lit)`

  const face = (art: ReactNode) => (
    <svg viewBox="0 0 160 160" aria-hidden="true">
      <path d={edge} fill={stops[1]} filter={lit} />
      <circle cx="80" cy="80" r="60" fill={stops[0]} />
      <circle
        cx="80"
        cy="80"
        r="60"
        fill="none"
        stroke={stops[2]}
        strokeWidth="4"
        filter={lit}
      />
      <g fill={stops[2]} filter={lit}>
        {art}
      </g>
    </svg>
  )

  return (
    <div ref={ref} className="medal" data-on={on && seen}>
      <div className="medal-swing">
        <svg className="medal-ribbon" viewBox="0 0 200 290" aria-hidden="true">
          <defs>
            <MetalFilter id={`${id}-lit`} light={light} lightRef={lightRef} />
          </defs>
          <path d="M184-20H132L82 132H118Z" fill="#a8a59f" />
          <path d="M165-20H151L96 132H104Z" fill="#0e0e0f" />
          <path d="M16-20H68L118 132H82Z" fill="#f1eee8" />
          <path d="M35-20H49L104 132H96Z" fill="#0e0e0f" />
          <circle
            cx="100"
            cy="130"
            r="13"
            fill="none"
            stroke={stops[2]}
            strokeWidth="6"
            filter={lit}
          />
        </svg>
        <button
          type="button"
          className="medal-disc"
          aria-label={label}
          onClick={() => setTurns((current) => current + 1)}
        >
          <span
            className="medal-faces"
            style={css({ '--turn': `${turns * 180}deg` })}
          >
            {face(emblems[emblem])}
            {face(emblems.year)}
          </span>
        </button>
      </div>
    </div>
  )
}
