import { useNavigate } from '@tanstack/react-router'
import Dither from '@/components/Dither'
import Signature from '@/components/Signature'
import { lock } from '@/lib/gate'

interface FooterProps {
  /** The home page shuts its own gate; other pages go there to be locked out. */
  onLock?: () => void
}

export default function Footer({ onLock }: FooterProps) {
  const navigate = useNavigate()
  const lockAndLeave = () => {
    lock()
    navigate({ to: '/' })
  }

  return (
    <footer className="noir overflow-hidden">
      <Dither />
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-8 pt-6 pb-5">
        <div className="w-full max-w-sm">
          <Signature />
        </div>
        <div className="mono flex flex-wrap items-center gap-x-4 sm:gap-x-8 text-muted-foreground max-sm:w-full max-sm:justify-between">
          <p>
            © {new Date().getFullYear()}{' '}
            {/* The full name and the button don't fit on one line on phones */}
            <span className="sm:hidden">zhakazx</span>
            <span className="max-sm:hidden">Zhaka Hidayat Yasir</span>
          </p>
          <button
            type="button"
            onClick={onLock ?? lockAndLeave}
            className="-mx-2 min-h-11 cursor-pointer px-2 text-foreground underline-offset-4 hover:underline"
          >
            Lock the door again
          </button>
        </div>
      </div>
    </footer>
  )
}
