import { Link } from '@tanstack/react-router'
import KeyholeMark from '@/components/KeyholeMark'

const links = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
] as const

export default function SiteHeader() {
  return (
    <header className="wrap flex items-center justify-between gap-4 py-3">
      <Link
        to="/"
        className="group inline-flex min-h-11 items-center gap-2.5 font-medium"
      >
        <KeyholeMark className="size-7" />
        <span className="max-sm:sr-only">zhakazx</span>
      </Link>
      <nav aria-label="Main" className="mono -mr-2.5 flex">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="inline-flex min-h-11 items-center px-2.5 decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
