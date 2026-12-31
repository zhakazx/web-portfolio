import { ClientOnly } from '@tanstack/react-router'
import { GitHubCalendar } from 'react-github-calendar'
import { SectionTitle } from '@/components/Lettering'

const levels = ['#1f1f21', '#4b4b4e', '#85858a', '#c1bfba', '#f1eee8']

export default function GitHubSection() {
  return (
    <section id="github">
      <SectionTitle>GitHub</SectionTitle>
      <p className="mt-8 text-xl font-medium">What I pushed this year.</p>
      <div className="mt-8 overflow-x-auto pb-2">
        <div className="min-h-[190px] min-w-[1010px]">
          {/* The calendar renders differently on the server */}
          <ClientOnly>
            <GitHubCalendar
              username="zhakazx"
              year={new Date().getFullYear()}
              colorScheme="dark"
              blockSize={15}
              blockMargin={4}
              blockRadius={0}
              fontSize={15}
              theme={{ light: levels, dark: levels }}
              style={{ color: 'var(--color-muted-foreground)' }}
              labels={{
                totalCount: '{{count}} contributions in {{year}}',
              }}
            />
          </ClientOnly>
        </div>
      </div>
    </section>
  )
}
