import { Link } from '@tanstack/react-router'
import { KeyArt } from '@/components/skeleton-key/art'

/** Pointing at the tile drops the key into the lock and turns it. */
export default function ContactTile() {
  return (
    <section className="tile tile-noir noir contact-tile group flex min-h-56 flex-col justify-end lg:col-span-7">
      <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-medium tracking-tight">
        <Link to="/contact" className="tile-link">
          Let’s work
          <br />
          together
        </Link>
      </h2>
      <p className="mt-3 max-w-[9.5rem] text-[0.9375rem] leading-snug text-muted-foreground sm:max-w-none">
        Open to remote, freelance & full-time.
      </p>
      <div className="contact-lock" aria-hidden="true">
        <svg viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="58" />
          {Array.from({ length: 24 }, (_, i) => (
            <line
              key={i}
              x1="80"
              x2="80"
              y1="4"
              y2={i % 6 === 0 ? '14' : '10'}
              transform={`rotate(${i * 15} 80 80)`}
            />
          ))}
          <path d="M80 52a17 17 0 0 1 9 31.400L95 112H65l6-28.600A17 17 0 0 1 80 52Z" />
        </svg>
        <div className="contact-key">
          <KeyArt />
        </div>
      </div>
    </section>
  )
}
