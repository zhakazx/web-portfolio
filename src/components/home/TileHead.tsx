import { ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'
import KeyholeMark from '@/components/KeyholeMark'
import { MixedWord, useInView } from '@/components/Lettering'

interface TileHeadProps {
  title: string
  to: LinkProps['to']
  hash?: string
  on: boolean
  /** Text shown with an arrow in the corner, instead of the keyhole. */
  cta?: string
}

/** Title of a tile. Its link covers the whole tile, which must be a `.tile`. */
export default function TileHead({ title, to, hash, on, cta }: TileHeadProps) {
  const [ref, seen] = useInView<HTMLHeadingElement>()

  return (
    <div className="flex items-start justify-between gap-3">
      <h2 ref={ref} className="mixed-title tile-title">
        <Link to={to} hash={hash} className="tile-link">
          <MixedWord word={title} on={on && seen} />
        </Link>
      </h2>
      {cta ? (
        <span
          className="mono inline-flex h-9 shrink-0 items-center gap-1.5"
          aria-hidden="true"
        >
          {cta}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      ) : (
        <KeyholeMark />
      )}
    </div>
  )
}
