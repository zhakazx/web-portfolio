import { Mail } from 'lucide-react'
import ContactTile from '@/components/home/ContactTile'
import GitHubTile from '@/components/home/GitHubTile'
import MedalsTile from '@/components/home/MedalsTile'
import ProfileTile from '@/components/home/ProfileTile'
import ProjectsTile from '@/components/home/ProjectsTile'
import SkillsTile from '@/components/home/SkillsTile'
import TileHead from '@/components/home/TileHead'
import MakassarClock from '@/components/MakassarClock'
import { socials } from '@/data/profile'

const contacts = [
  ...socials,
  { label: 'Email', href: 'mailto:zhakazx@gmail.com', icon: Mail },
]

export default function Board({ on }: { on: boolean }) {
  return (
    <main className="wrap board pb-10 lg:pb-14">
      <ProfileTile on={on} />
      <ProjectsTile on={on} />
      <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-[inherit] lg:col-span-5">
        <MedalsTile on={on} />
        <section className="tile flex flex-col justify-center">
          <MakassarClock on={on} />
        </section>
      </div>

      <ul className="grid grid-cols-5 gap-2 sm:gap-3 lg:col-span-12">
        {contacts.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith('http') && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
              className="btn btn-quiet w-full px-0"
            >
              <Icon className="size-4" aria-hidden="true" />
              <span className="max-md:sr-only">{label}</span>
            </a>
          </li>
        ))}
      </ul>

      <GitHubTile on={on} />
      <SkillsTile on={on} />

      <section className="tile group flex flex-col justify-between gap-8 lg:col-span-5">
        <TileHead title="About" to="/about" on={on} />
        <p className="text-xl leading-snug font-medium tracking-tight text-pretty">
          I build full-stack web products end-to-end, obsessing over small
          details that make software feel right to use.
        </p>
      </section>
      <ContactTile />
    </main>
  )
}
