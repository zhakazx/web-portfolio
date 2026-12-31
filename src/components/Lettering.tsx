import { useEffect, useRef, useState } from 'react'
import { skpGlyph, skpPixels } from '@/lib/skeleton-key'

/** True once the element has scrolled into view. */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, seen] as const
}

/** A capital built from square pixels that pop in from the top down. */
export function PixelLetter({ char, on }: { char: string; on: boolean }) {
  return (
    <span className="pixel-letter" data-on={on} aria-hidden="true">
      {skpPixels(skpGlyph(char), 0, 700).map((cell) => (
        <span
          key={`${cell.col}-${cell.row}`}
          style={{
            left: `calc(var(--cell) * ${cell.col})`,
            top: `calc(var(--cell) * ${cell.row})`,
            transitionDelay: on ? `${Math.round(cell.at)}ms` : undefined,
          }}
        />
      ))}
    </span>
  )
}

/** Pixel capital, then the rest of the word written out in script. */
export function MixedWord({ word, on }: { word: string; on: boolean }) {
  return (
    <>
      <span className="sr-only">{word}</span>
      <PixelLetter char={word[0]} on={on} />
      <span className="script" data-on={on} aria-hidden="true">
        {word.slice(1)}
      </span>
    </>
  )
}

export function SectionTitle({
  children,
  as: Heading = 'h2',
}: {
  children: string
  as?: 'h1' | 'h2'
}) {
  const [ref, seen] = useInView<HTMLHeadingElement>()
  return (
    <Heading ref={ref} className="mixed-title">
      <MixedWord word={children} on={seen} />
    </Heading>
  )
}
