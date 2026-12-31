import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import GitHubSection from '@/components/sections/GitHubSection'
import SkillsSection from '@/components/sections/SkillsSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
// import ProjectsSection from '@/components/sections/ProjectsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/Footer'
import Gate from '@/components/skeleton-key/Gate'
import { isUnlocked, lock, unlock } from '@/lib/gate'

function App() {
  // The server can't know about earlier visits, so the first render is always
  // locked; __root.tsx hides the gate before paint when it isn't needed.
  const [gate, setGate] = useState<'shut' | 'opening' | 'gone'>('shut')
  const gone = gate === 'gone'
  // A new visit remounts the page, so everything that animates on scroll
  // starts over after the door has been locked again.
  const [visit, setVisit] = useState(0)
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isUnlocked()) setGate('gone')
  }, [])

  useEffect(() => {
    const page = pageRef.current
    if (gone || !page) return
    document.documentElement.style.overflow = 'hidden'
    page.inert = true
    return () => {
      page.inert = false
      document.documentElement.style.overflow = ''
    }
  }, [gone])

  const lockAgain = () => {
    lock()
    window.scrollTo({ top: 0, behavior: 'instant' })
    setGate('shut')
    setVisit((current) => current + 1)
  }

  return (
    <>
      {!gone && (
        <Gate
          greeting="welcome to my"
          word="portfolio"
          tags={['#zhaka', '#developer', '#react', '#golang']}
          name="Zhaka Hidayat Yasir"
          about={[
            'fullstack developer',
            'building for the web,',
            'end to end.',
          ]}
          links={['github.com/zhakazx', 'Makassar, ID']}
          signature="zhakazx"
          release="1.0"
          onOpen={() => setGate('opening')}
          onComplete={() => {
            unlock()
            setGate('gone')
          }}
        />
      )}
      <div key={visit} ref={pageRef}>
        <HeroSection on={gate !== 'shut'} />
        <main>
          <div className="noir">
            <div className="wrap space-y-24 py-24 lg:space-y-32 lg:py-32">
              <AboutSection />
              <GitHubSection />
            </div>
          </div>
          <div className="ivory">
            <div className="wrap py-24 lg:py-32">
              <SkillsSection />
            </div>
          </div>
          <div className="noir">
            <div className="wrap py-24 lg:py-32">
              <AchievementsSection />
              {/* <ProjectsSection /> */}
            </div>
          </div>
          <div className="ivory">
            <div className="wrap py-24 lg:py-32">
              <ContactSection />
            </div>
          </div>
        </main>
        <Footer above="ivory" onLock={lockAgain} />
      </div>
    </>
  )
}

export const Route = createFileRoute('/')({ component: App })
