import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import type { PointerEvent } from 'react'
import KeyholePortrait from '@/components/KeyholePortrait'
import { MixedWord } from '@/components/Lettering'
import {
  BlobArt,
  KeyArt,
  SwooshArt,
  Typed,
  css,
} from '@/components/skeleton-key/art'
import { skpTagSize } from '@/lib/skeleton-key'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

const tags = ['#developer', '#react', '#nextjs', '#golang']

const makassarTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Makassar',
  hour: '2-digit',
  minute: '2-digit',
})

function MakassarClock({ on }: { on: boolean }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const sync = () => setTime(makassarTime.format(new Date()))
    sync()
    const id = window.setInterval(sync, 15_000)
    return () => window.clearInterval(id)
  }, [])

  const [h, m] = (time ?? '10:10').split(':').map(Number)

  return (
    <div className="clock-note">
      <div className="skp-blob" data-on={on} data-clock={on && time !== null}>
        <BlobArt pct={100} time={{ h, m }} />
      </div>
      <p className="hand">{time && `it’s\u00a0${time} in\u00a0Makassar`}</p>
    </div>
  )
}

export default function HeroSection({ on }: { on: boolean }) {
  const [tag, setTag] = useState(0)
  const heroRef = useRef<HTMLElement>(null)
  const lightRef = useRef<SVGFEPointLightElement>(null)

  /* Pieces drift with the pointer, and the light slides along the key. */
  const handleMove = (event: PointerEvent) => {
    const hero = heroRef.current
    if (!hero || event.pointerType !== 'mouse') return
    const box = hero.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    hero.style.setProperty('--skp-px', (x * 2 - 1).toFixed(3))
    hero.style.setProperty('--skp-py', (y * 2 - 1).toFixed(3))
    lightRef.current?.setAttribute('x', (x * 340 - 100).toFixed(0))
    lightRef.current?.setAttribute('y', (y * 400).toFixed(0))
  }

  return (
    <header
      ref={heroRef}
      onPointerMove={handleMove}
      className="hero ivory relative overflow-hidden"
    >
      <div className="wrap flex min-h-svh flex-col">
        <nav
          aria-label="Main"
          className="mono -mx-1 flex flex-wrap justify-between pt-2 md:-mx-3 md:justify-start md:pt-4"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center px-1 underline-offset-4 hover:underline md:px-3"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hero-grid">
          <div className="hero-name">
            <p className="text-lg font-medium md:text-xl" data-on={on}>
              <span className="sr-only">Hi, my name is</span>
              <span aria-hidden="true" className="whitespace-pre">
                <Typed text="hi, my name is" />
              </span>
            </p>
            <h1 className="mt-3 md:mt-6">
              <span className="hero-word">
                <MixedWord word="Zhaka" on={on} />
              </span>{' '}
              <span className="hero-surname">Hidayat Yasir</span>
            </h1>
          </div>

          <p className="hero-role">
            <span>Fullstack developer in&nbsp;Makassar, Indonesia</span>
          </p>

          <div className="hero-cta flex flex-wrap gap-2 md:gap-3">
            <Link to="/projects" className="btn btn-primary">
              View projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a href="/resume.pdf" download className="btn btn-quiet">
              <Download className="size-4" aria-hidden="true" />
              Download CV
            </a>
          </div>

          <div className="hero-clock skp-par" style={css({ '--d': 18 })}>
            <MakassarClock on={on} />
          </div>

          <div className="hero-portrait">
            <div className="skp-par" style={css({ '--d': 10 })}>
              <KeyholePortrait on={on} />
            </div>
            <div
              className="hero-key skp-par"
              data-on={on}
              style={css({ '--d': 26 })}
              aria-hidden="true"
            >
              <div>
                <KeyArt lightRef={lightRef} />
              </div>
            </div>
            <button
              type="button"
              className="hero-tag skp-tag skp-par"
              data-on={on}
              style={css({ '--d': 20 })}
              onClick={() => setTag((current) => (current + 1) % tags.length)}
              aria-label={`${tags[tag]}, show another`}
            >
              <SwooshArt />
              <span className="skp-pill">
                <span key={tag} style={{ fontSize: skpTagSize(tags[tag]) }}>
                  {tags[tag]}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
