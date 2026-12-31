import Dither from '@/components/Dither'
import Signature from '@/components/Signature'

interface FooterProps {
  onLock?: () => void
}

export default function Footer({ onLock }: FooterProps) {
  return (
    <footer className="noir overflow-hidden">
      <Dither />
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-8 pt-6 pb-5">
        <div className="w-full max-w-sm">
          <Signature />
        </div>
        <div className="mono flex flex-wrap items-center gap-x-8 text-muted-foreground max-sm:w-full max-sm:justify-between">
          <p>© {new Date().getFullYear()} Zhaka Hidayat Yasir</p>
          {onLock && (
            <button
              type="button"
              onClick={onLock}
              className="-mx-2 min-h-11 cursor-pointer px-2 text-foreground underline-offset-4 hover:underline"
            >
              Lock the door again
            </button>
          )}
        </div>
      </div>
    </footer>
  )
}
