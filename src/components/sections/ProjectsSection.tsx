import { ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import type { Project } from '@/lib/projects'
import { SectionTitle } from '@/components/Lettering'
import ProjectCard from '@/components/ProjectCard'
import projectsData from '@/data/projects.json'

export default function ProjectsSection() {
  const featuredProjects: Array<Project> = projectsData.featured

  return (
    <section id="projects">
      <SectionTitle>Projects</SectionTitle>
      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <Link to="/projects" className="btn btn-quiet mt-8">
        View all projects
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  )
}
