import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import Board from '@/components/home/Board'
import SiteHeader from '@/components/SiteHeader'
import Footer from '@/components/Footer'
import Gate from '@/components/skeleton-key/Gate'
import { isUnlocked, lock, unlock } from '@/lib/gate'
import { seo } from '@/lib/seo'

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
      <div key={visit} ref={pageRef} className="ivory">
        <SiteHeader />
        <Board on={gate !== 'shut'} />
        <Footer onLock={lockAgain} />
      </div>
    </>
  )
}

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      path: '/',
      title: 'Zhaka Hidayat Yasir - Fullstack Developer',
      description:
        'Portfolio of Zhaka Hidayat Yasir, a fullstack developer in Makassar, Indonesia, building web applications and dashboards with React, Next.js, Laravel, and Go.',
    }),
  component: App,
})
