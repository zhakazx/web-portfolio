import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import type { Project } from '@/lib/projects'
import Footer from '@/components/Footer'
import ProjectCard from '@/components/ProjectCard'
import { MixedWord, useInView } from '@/components/Lettering'
import projectsData from '@/data/projects.json'

export const Route = createFileRoute('/projects')({
  component: ProjectsPage,
})

function ProjectsPage() {
  const allProjects: Array<Project> = projectsData.all
  const [ref, seen] = useInView<HTMLHeadingElement>()

  return (
    <div className="noir">
      <div className="wrap pt-4 pb-12">
        <header>
          <Link
            to="/"
            className="mono inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
          <h1 ref={ref} className="mixed-title mt-14">
            <MixedWord word="Projects" on={seen} />
          </h1>
          <p className="mt-10 max-w-[52ch] text-xl">
            A comprehensive collection of my work in web development, from
            enterprise applications to educational platforms.
          </p>
        </header>

        <main className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {allProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </main>
      </div>
      <Footer above="noir" />
    </div>
  )
}
