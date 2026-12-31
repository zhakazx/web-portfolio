/** The portrait seen through the lock, with the gate's ring and ticks. */
export default function KeyholePortrait({ on }: { on: boolean }) {
  return (
    <svg
      viewBox="-12 -40 424 590"
      className="keyhole-portrait"
      data-on={on}
      role="img"
      aria-label="Pixel portrait of Zhaka Hidayat Yasir"
    >
      <defs>
        <clipPath id="keyhole">
          <path d="M200 20A150 150 0 0 1 288 291L330 540H70L112 291A150 150 0 0 1 200 20Z" />
        </clipPath>
      </defs>
      <circle
        className="portrait-ring"
        cx="200"
        cy="170"
        r="176"
        pathLength={1}
      />
      <g className="portrait-ticks">
        {Array.from({ length: 24 }, (_, i) => (
          <line
            key={i}
            x1="200"
            x2="200"
            y1="-33"
            y2={i % 6 === 0 ? '-17' : '-23'}
            transform={`rotate(${i * 15} 200 170)`}
          />
        ))}
      </g>
      <g clipPath="url(#keyhole)">
        <rect x="40" y="0" width="320" height="560" fill="#000" />
        <image href="/zhaka.jpg" x="1" y="-19" width="405" height="499.8" />
      </g>
    </svg>
  )
}
