import { useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '@/lib/projects'

export default function ProjectCard({ project }: { project: Project }) {
  const [hasError, setHasError] = useState(false)

  return (
    <article id={project.id} className="group flex scroll-mt-6 flex-col">
      <div className="aspect-[2/1] overflow-hidden rounded-[1.25rem] bg-muted">
        {!hasError && (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            className="project-shot size-full object-cover object-top"
            onError={() => setHasError(true)}
          />
        )}
      </div>

      <div className="flex grow flex-col pt-4">
        <h2 className="text-xl font-medium tracking-tight">{project.title}</h2>
        <p className="mt-2 text-[0.9375rem] leading-normal">
          {project.description}
        </p>
        <p className="mt-2 mb-2 text-sm text-muted-foreground">
          {project.technologies.join(', ')}
        </p>

        <div className="mt-auto flex min-h-11 flex-wrap items-center gap-x-6 ">
          {project.isPrivate ? (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <svg
                viewBox="0 0 24 32"
                className="h-5 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M12 1a9 9 0 0 1 5 16.500L20 31H4l3-13.500A9 9 0 0 1 12 1Z"
                  fill="currentColor"
                />
              </svg>
              Private, code under NDA
            </p>
          ) : (
            <>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-4 hover:underline"
                >
                  Live preview
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-4 hover:underline"
                >
                  <Github className="size-4" aria-hidden="true" />
                  Code
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  )
}
