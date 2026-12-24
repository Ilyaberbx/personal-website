import type { Rosette } from '../data/types'

const FULL_TURN = Math.PI * 2
const POINTS_PER_RING = 540
const RINGS = [
  { base: 355, amplitude: 105 },
  { base: 205, amplitude: 85 },
  { base: 82, amplitude: 60 },
]

const toPath = (points: string[]) => `M${points.join('L')}`

/** Closed curves whose radius is modulated by two harmonics, repeated with a phase shift. Fits a 1000-unit box centred on 0,0. */
export function rosettePath({ petals, twist, lines }: Rosette): string {
  const ring = (base: number, amplitude: number, phase: number) =>
    toPath(
      Array.from({ length: POINTS_PER_RING }, (_, i) => {
        const t = (i / POINTS_PER_RING) * FULL_TURN
        const petal = amplitude * Math.cos(petals * t + phase) * Math.cos(twist * t)
        const drift = amplitude * 0.32 * Math.sin(twist * t + phase)
        const radius = base + petal + drift
        return `${(radius * Math.cos(t)).toFixed(1)} ${(radius * Math.sin(t)).toFixed(1)}`
      }),
    ) + 'Z'

  return RINGS.flatMap(({ base, amplitude }) =>
    Array.from({ length: lines }, (_, i) => ring(base, amplitude, (i / lines) * FULL_TURN)),
  ).join('')
}

/** A woven band of phase-shifted waves in a 1000 by 300 box. */
export function wavePath(lines: number): string {
  return Array.from({ length: lines }, (_, i) =>
    toPath(
      Array.from({ length: 201 }, (_, step) => {
        const x = step * 5
        const y = 150 + 110 * Math.sin(x / 70 + i * 0.24) * Math.cos(x / 310 + i * 0.13)
        return `${x} ${y.toFixed(1)}`
      }),
    ),
  ).join('')
}
