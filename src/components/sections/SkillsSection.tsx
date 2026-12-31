import {
  SiBootstrap,
  SiCloudflare,
  SiCss,
  SiDocker,
  SiGit,
  SiGo,
  SiGooglecloud,
  SiHtml5,
  SiJavascript,
  SiKubernetes,
  SiLaravel,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRedis,
  SiSvelte,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { SectionTitle } from '@/components/Lettering'

const groups = [
  {
    name: 'Languages',
    skills: [
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Python', icon: SiPython },
      { name: 'Golang', icon: SiGo },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Svelte', icon: SiSvelte },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Bootstrap', icon: SiBootstrap },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
    ],
  },
  {
    name: 'Backend and data',
    skills: [
      { name: 'Laravel', icon: SiLaravel },
      { name: 'NestJS', icon: SiNestjs },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MySQL', icon: SiMysql },
      { name: 'Redis', icon: SiRedis },
    ],
  },
  {
    name: 'Infrastructure and tools',
    skills: [
      { name: 'Docker', icon: SiDocker },
      { name: 'Kubernetes', icon: SiKubernetes },
      { name: 'GCP', icon: SiGooglecloud },
      { name: 'Cloudflare', icon: SiCloudflare },
      { name: 'Git', icon: SiGit },
      { name: 'Postman', icon: SiPostman },
      { name: 'Swagger', icon: SiSwagger },
    ],
  },
]

export default function SkillsSection() {
  return (
    <section id="skills">
      <SectionTitle>Skills</SectionTitle>
      <div className="mt-12 space-y-12">
        {groups.map((group) => (
          <div
            key={group.name}
            className="grid gap-4 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10"
          >
            <h3 className="md:pt-2.5">{group.name}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <li key={skill.name} className="pill">
                  <skill.icon className="size-5" aria-hidden="true" />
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
