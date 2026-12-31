import { SectionTitle } from '@/components/Lettering'
import { socials } from '@/data/profile'

const details = [
  { label: 'Location', value: 'Makassar, Indonesia' },
  { label: 'Email', value: 'zhakazx@gmail.com' },
  { label: 'Pronouns', value: 'he/him' },
]

export default function AboutSection() {
  return (
    <>
      <section className="tile flex flex-col justify-between gap-10 lg:col-span-8">
        <SectionTitle as="h1">About me</SectionTitle>
        <div>
          <p className="max-w-[34ch] text-[clamp(1.375rem,2.6vw,2rem)] leading-[1.25] font-medium tracking-tight text-pretty">
            I build full-stack web products end-to-end, obsessing over small
            details that make software feel right to use.
          </p>
          <p className="mt-4 max-w-[52ch]">
            Currently working with <strong>Laravel</strong>,{' '}
            <strong>TypeScript</strong>, <strong>React</strong>,{' '}
            <strong>Next.js</strong>, and <strong>Tailwind CSS</strong>.
          </p>
        </div>
      </section>
      <section
        aria-label="Details"
        className="tile flex flex-col justify-between gap-8 lg:col-span-4"
      >
        <dl className="space-y-3">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-sm text-muted-foreground lowercase">
                {detail.label}/
              </dt>
              <dd className="font-medium">{detail.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="flex gap-2">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="btn btn-quiet size-12 p-0"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
