import { useRef, useState } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import type { PointerEvent } from 'react'
import KeyholePortrait from '@/components/KeyholePortrait'
import { MixedWord } from '@/components/Lettering'
import { KeyArt, SwooshArt, Typed, css } from '@/components/skeleton-key/art'
import { skpTagSize } from '@/lib/skeleton-key'

const tags = ['#developer', '#react', '#nextjs', '#golang']

export default function ProfileTile({ on }: { on: boolean }) {
  const [tag, setTag] = useState(0)
  const tileRef = useRef<HTMLElement>(null)
  const lightRef = useRef<SVGFEPointLightElement>(null)

  /* Pieces drift with the pointer, and the light slides along the key. */
  const handleMove = (event: PointerEvent) => {
    const tile = tileRef.current
    if (!tile || event.pointerType !== 'mouse') return
    const box = tile.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    tile.style.setProperty('--skp-px', (x * 2 - 1).toFixed(3))
    tile.style.setProperty('--skp-py', (y * 2 - 1).toFixed(3))
    lightRef.current?.setAttribute('x', (x * 340 - 100).toFixed(0))
    lightRef.current?.setAttribute('y', (y * 400).toFixed(0))
  }

  return (
    <section
      ref={tileRef}
      onPointerMove={handleMove}
      className="tile hero lg:col-span-7 lg:row-span-2"
    >
      <div className="hero-grid">
        <div className="hero-name">
          <p className="font-medium" data-on={on}>
            <span className="sr-only">Hi, my name is</span>
            <span aria-hidden="true" className="whitespace-pre">
              <Typed text="hi, my name is" />
            </span>
          </p>
          <h1 className="mt-3">
            <span className="hero-word">
              <MixedWord word="Zhaka" on={on} />
            </span>{' '}
            <span className="hero-surname">Hidayat Yasir</span>
          </h1>
        </div>

        <p className="hero-role">
          Fullstack developer in&nbsp;Makassar, Indonesia
        </p>

        <div className="hero-cta flex flex-wrap gap-2">
          <Link to="/projects" className="btn btn-primary">
            View projects
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a href="/resume.pdf" download className="btn btn-quiet">
            <Download className="size-4" aria-hidden="true" />
            Download CV
          </a>
        </div>

        <div className="hero-portrait">
          <div className="skp-par" style={css({ '--d': 6 })}>
            <KeyholePortrait on={on} />
          </div>
          <div
            className="hero-key skp-par"
            data-on={on}
            style={css({ '--d': 14 })}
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
            style={css({ '--d': 12 })}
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
    </section>
  )
}
