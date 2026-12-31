import { cn } from '@/lib/utils'

/** A small lock. Inside a `.group` it turns when the group is pointed at. */
export default function KeyholeMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn('keyhole-mark size-9 shrink-0', className)}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="17.5" fill="none" stroke="currentColor" />
      <path
        d="M20 11a5 5 0 0 1 2.600 9.270L24.500 29h-9l1.900-8.730A5 5 0 0 1 20 11Z"
        fill="currentColor"
      />
    </svg>
  )
}
