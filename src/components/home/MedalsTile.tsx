import { useRef } from 'react'
import type { PointerEvent } from 'react'
import TileHead from '@/components/home/TileHead'
import Medal from '@/components/Medal'

const medals = [
  {
    metal: 'gold',
    emblem: 'first',
    label: 'Turn over the medal for 1st Place, LKS Province South Sulawesi',
  },
  {
    metal: 'silver',
    emblem: 'fleur',
    label: 'Turn over the medal for Medallion of Excellence, LKS National',
  },
] as const

export default function MedalsTile({ on }: { on: boolean }) {
  const lights = useRef<Array<SVGFEPointLightElement | null>>([])

  /* The glint on both medals follows the pointer */
  const handleMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - box.left) / box.width) * 260 - 50
    const y = ((event.clientY - box.top) / box.height) * 260 - 50
    for (const light of lights.current) {
      light?.setAttribute('x', x.toFixed(0))
      light?.setAttribute('y', y.toFixed(0))
    }
  }

  return (
    <section
      onPointerMove={handleMove}
      className="tile tile-noir noir group flex flex-col justify-between gap-4"
    >
      <div className="-mt-5 flex justify-center gap-5 sm:-mt-6">
        {medals.map((medal, i) => (
          <div key={medal.metal} className="relative z-10 w-[5.5rem]">
            <Medal
              {...medal}
              on={on}
              lightRef={(light) => {
                lights.current[i] = light
              }}
            />
          </div>
        ))}
      </div>
      <TileHead title="Medals" to="/about" hash="achievements" on={on} />
    </section>
  )
}
