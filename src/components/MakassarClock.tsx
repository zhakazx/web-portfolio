import { useEffect, useState } from 'react'
import { BlobArt } from '@/components/skeleton-key/art'

const makassarTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Makassar',
  hour: '2-digit',
  minute: '2-digit',
})

export default function MakassarClock({ on }: { on: boolean }) {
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
