import { SectionTitle } from '@/components/Lettering'
import { skillGroups } from '@/data/skills'

export default function SkillsSection() {
  return (
    <section id="skills" className="tile lg:col-span-12">
      <SectionTitle>Skills</SectionTitle>
      <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.name}>
            <h3 className="text-base">{group.name}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li key={skill.name} className="pill">
                  <skill.icon className="size-4" aria-hidden="true" />
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
