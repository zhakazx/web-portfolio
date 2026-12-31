import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from 'react-icons/fa6'
import { SectionTitle } from '@/components/Lettering'

const details = [
  { label: 'Location', value: 'Makassar, Indonesia' },
  { label: 'Email', value: 'zhakazx@gmail.com' },
  { label: 'Pronouns', value: 'he/him' },
]

const socials = [
  { label: 'GitHub', href: 'https://github.com/zhakazx', icon: FaGithub },
  { label: 'Twitter', href: 'https://twitter.com/zhakazx', icon: FaXTwitter },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/zhakazx',
    icon: FaLinkedinIn,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/zhakazx',
    icon: FaInstagram,
  },
]

export default function AboutSection() {
  return (
    <section id="about">
      <SectionTitle>About me</SectionTitle>
      <p className="mt-10 max-w-[34ch] text-[clamp(1.5rem,3.4vw,2.5rem)] leading-[1.25] font-medium tracking-tight text-pretty">
        I build full-stack web products end-to-end, obsessing over small details
        that make software feel right to use.
      </p>
      <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-16">
        <div>
          <p className="max-w-[48ch]">
            Currently working with <strong>Laravel</strong>,{' '}
            <strong>TypeScript</strong>, <strong>React</strong>,{' '}
            <strong>Next.js</strong>, and <strong>Tailwind CSS</strong>.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-quiet"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <dl className="space-y-3">
          {details.map((detail) => (
            <div key={detail.label} className="flex flex-wrap gap-x-3">
              <dt className="text-muted-foreground lowercase">
                {detail.label}/
              </dt>
              <dd className="font-medium">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
