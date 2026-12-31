import { useState } from 'react'
import TileHead from '@/components/home/TileHead'
import { skillGroups } from '@/data/skills'

const skills = skillGroups.flatMap((group) => group.skills)

export default function SkillsTile({ on }: { on: boolean }) {
  const [name, setName] = useState<string | null>(null)

  return (
    <section className="tile group flex flex-col lg:col-span-4">
      <TileHead title="Skills" to="/about" hash="skills" on={on} />
      <ul
        className="relative z-10 mt-5 grid grid-cols-8 gap-y-1"
        onPointerLeave={() => setName(null)}
      >
        {skills.map((skill) => (
          <li
            key={skill.name}
            onPointerEnter={() => setName(skill.name)}
            className="grid h-9 place-items-center transition-transform hover:scale-125"
          >
            <skill.icon className="size-5" aria-hidden="true" />
            <span className="sr-only">{skill.name}</span>
          </li>
        ))}
      </ul>
      <p className="hand mt-auto pt-2 text-xl" aria-hidden="true">
        {name ?? `${skills.length} tools I reach for`}
      </p>
    </section>
  )
}
