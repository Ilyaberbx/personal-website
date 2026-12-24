import type { Rosette } from '../../data/types'
import { rosettePath } from '../../lib/guilloche'

type RosetteArtProps = { rosette: Rosette; className?: string; stroke?: string }

export function RosetteArt({ rosette, className, stroke = 'currentColor' }: RosetteArtProps) {
  return (
    <svg className={className} viewBox="-500 -500 1000 1000" aria-hidden="true">
      <path d={rosettePath(rosette)} fill="none" stroke={stroke} strokeWidth={0.75} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
