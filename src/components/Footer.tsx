import Dither from '@/components/Dither'
import Signature from '@/components/Signature'

interface FooterProps {
  /** Tone of whatever the footer follows, which the dither dissolves from. */
  above: 'ivory' | 'noir'
  onLock?: () => void
}

export default function Footer({ above, onLock }: FooterProps) {
  return (
    <footer className="noir overflow-hidden">
      <Dither above={above} />
      <div className="wrap pt-10 pb-6 lg:pt-14">
        <Signature />
        <div className="mono mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-muted-foreground lg:mt-20">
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
