import { createFileRoute } from '@tanstack/react-router'
import type { Project } from '@/lib/projects'
import Footer from '@/components/Footer'
import { SectionTitle } from '@/components/Lettering'
import ProjectCard from '@/components/ProjectCard'
import SiteHeader from '@/components/SiteHeader'
import projectsData from '@/data/projects.json'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/projects')({
  head: () =>
    seo({
      path: '/projects',
      title: 'Projects - Zhaka Hidayat Yasir',
      description:
        'Projects by Zhaka Hidayat Yasir: a clothing storefront, a coffee roastery landing page, a point-of-sale app, and an HR and attendance dashboard.',
    }),
  component: ProjectsPage,
})

function ProjectsPage() {
  const allProjects: Array<Project> = projectsData.all

  return (
    <div className="ivory flex min-h-svh flex-col">
      <SiteHeader />
      <main className="wrap grow pt-4 pb-10 lg:pb-14">
        <SectionTitle as="h1">Projects</SectionTitle>
        <p className="mt-5 max-w-[52ch] text-lg">
          A comprehensive collection of my work in web development, from
          enterprise applications to educational platforms.
        </p>
        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {allProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
