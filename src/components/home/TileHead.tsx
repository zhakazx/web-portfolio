import { Link } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'
import KeyholeMark from '@/components/KeyholeMark'
import { MixedWord, useInView } from '@/components/Lettering'

interface TileHeadProps {
  title: string
  to: LinkProps['to']
  hash?: string
  on: boolean
}

/** Title of a tile. Its link covers the whole tile, which must be a `.tile`. */
export default function TileHead({ title, to, hash, on }: TileHeadProps) {
  const [ref, seen] = useInView<HTMLHeadingElement>()

  return (
    <div className="flex items-start justify-between gap-3">
      <h2 ref={ref} className="mixed-title tile-title">
        <Link to={to} hash={hash} className="tile-link">
          <MixedWord word={title} on={on && seen} />
        </Link>
      </h2>
      <KeyholeMark />
    </div>
  )
}
