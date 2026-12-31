import { ClientOnly } from '@tanstack/react-router'
import { GitHubCalendar } from 'react-github-calendar'
import KeyholeMark from '@/components/KeyholeMark'
import { MixedWord, useInView } from '@/components/Lettering'

const levels = ['#262628', '#4b4b4e', '#85858a', '#c1bfba', '#f1eee8']

export default function GitHubTile({ on }: { on: boolean }) {
  const [ref, seen] = useInView<HTMLHeadingElement>()

  return (
    <section className="tile tile-noir noir group lg:col-span-8">
      <div className="flex items-start justify-between gap-3">
        <h2 ref={ref} className="mixed-title tile-title">
          <a
            href="https://github.com/zhakazx"
            target="_blank"
            rel="noopener noreferrer"
            className="tile-link"
          >
            <MixedWord word="Activity" on={on && seen} />
          </a>
        </h2>
        <KeyholeMark />
      </div>
      <div className="relative z-10 mt-5 overflow-x-auto [scrollbar-width:thin]">
        <div className="min-h-[8.5rem] w-max">
          {/* The calendar renders differently on the server */}
          <ClientOnly>
            <GitHubCalendar
              username="zhakazx"
              year={new Date().getFullYear()}
              colorScheme="dark"
              blockSize={10}
              blockMargin={2.8}
              blockRadius={0}
              fontSize={13}
              theme={{ light: levels, dark: levels }}
              style={{ color: 'var(--color-muted-foreground)' }}
              labels={{
                totalCount: '{{count}} GitHub contributions in {{year}}',
              }}
            />
          </ClientOnly>
        </div>
      </div>
    </section>
  )
}
