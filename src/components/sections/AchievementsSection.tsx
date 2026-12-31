import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { SectionTitle } from '@/components/Lettering'
import Medal from '@/components/Medal'

const achievements = [
  {
    id: 'lks-province',
    title: '1st Place, LKS Province South Sulawesi (2022)',
    metal: 'gold',
    emblem: 'first',
    description:
      'Successfully completed two modules demonstrating full-stack capabilities:',
    items: [
      {
        label: 'Frontend Development',
        text: 'Developed a custom webpage template from scratch using Vue.js.',
      },
      {
        label: 'Backend Development',
        text: 'Built and integrated a backend API using Laravel.',
      },
    ],
  },
  {
    id: 'lks-national',
    title: 'Medallion of Excellence, LKS National Indonesia (2022)',
    metal: 'silver',
    emblem: 'fleur',
    description:
      'Achieved distinction by excelling in a comprehensive four-module competition:',
    items: [
      {
        label: 'Speed Test',
        text: 'Completed a multi-part challenge including UI components (landing page, masonry layout, data charts, image sliders) and backend logic (PHP internationalization, JSON data analytics).',
      },
      {
        label: 'CMS Module',
        text: 'Created a custom WordPress theme and plugin.',
      },
      {
        label: 'Client-Side Module',
        text: 'Developed a "Hexaria" game using Canvas or DOM.',
      },
      {
        label: 'Server-Side Module',
        text: 'Built a dynamic frontend application (Vue.js or ReactJS) integrated with a Laravel RESTful API.',
      },
    ],
  },
] as const

export default function AchievementsSection() {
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
      id="achievements"
      onPointerMove={handleMove}
      className="tile tile-noir noir lg:col-span-12"
    >
      <SectionTitle>Achievements</SectionTitle>
      <div className="mt-6 grid gap-x-12 gap-y-10 lg:grid-cols-2">
        {achievements.map((achievement, i) => (
          <article
            key={achievement.id}
            className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-5 border-t border-border sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-6"
          >
            <div>
              <Medal
                metal={achievement.metal}
                emblem={achievement.emblem}
                label={`Turn over the medal for ${achievement.title}`}
                lightRef={(light) => {
                  lights.current[i] = light
                }}
              />
              {i === 0 && (
                <p className="hand mt-4 -rotate-4 text-center text-xl">
                  flip me over
                </p>
              )}
            </div>
            <div className="pt-5">
              <h3>{achievement.title}</h3>
              <p className="mt-2 text-[0.9375rem]">{achievement.description}</p>
              <dl className="mt-4 space-y-3 text-[0.9375rem] leading-normal">
                {achievement.items.map((item) => (
                  <div key={item.label}>
                    <dt className="font-medium">{item.label}</dt>
                    <dd className="text-muted-foreground">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
