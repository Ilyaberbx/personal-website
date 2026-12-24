import { useRef, type PointerEvent } from 'react'

const MAX_ANGLE_DEG = 100
const MAX_SHIFT = 200

/** Optically variable ink: the iris print turns with the viewing angle. */
export function useHero() {
  const irisRef = useRef<SVGLinearGradientElement>(null)

  const handlePointerMove = (event: PointerEvent) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const angle = (event.clientX / innerWidth) * 2 * MAX_ANGLE_DEG - MAX_ANGLE_DEG
    const shift = (event.clientY / innerHeight) * 2 * MAX_SHIFT - MAX_SHIFT
    irisRef.current?.setAttribute('gradientTransform', `rotate(${angle.toFixed(0)}) translate(${shift.toFixed(0)} 0)`)
  }

  return { irisRef, handlePointerMove }
}
