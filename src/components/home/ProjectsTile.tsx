import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import type { Project } from '@/lib/projects'
import TileHead from '@/components/home/TileHead'
import projectsData from '@/data/projects.json'

const featured: Array<Project> = projectsData.featured

/** Pointing at a project's name brings its screenshot to the front. */
export default function ProjectsTile({ on }: { on: boolean }) {
  const [shown, setShown] = useState(0)

  return (
    <section className="tile tile-noir noir group flex flex-col lg:col-span-5">
      <TileHead title="Projects" to="/projects" on={on} />
      <div className="mt-5 grid grow grid-cols-[auto_minmax(0,1fr)] gap-5">
        <ul className="relative z-10 -my-1.5 self-start">
          {featured.map((project, i) => (
            <li key={project.id}>
              <Link
                to="/projects"
                hash={project.id}
                onPointerEnter={() => setShown(i)}
                onFocus={() => setShown(i)}
                data-shown={i === shown}
                className="flex min-h-10 max-w-[9.5rem] items-center text-[0.9375rem] leading-tight text-muted-foreground transition-colors data-[shown=true]:text-foreground"
              >
                {project.title}
              </Link>
            </li>
          ))}
        </ul>
        <div className="project-peek" aria-hidden="true">
          {featured.map((project, i) => (
            <img
              key={project.id}
              src={project.image}
              alt=""
              data-shown={i === shown}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
