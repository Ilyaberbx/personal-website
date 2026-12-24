import { rosettePath, wavePath } from './guilloche'

const coordinates = (path: string) => path.match(/-?\d+(\.\d+)?/g)!.map(Number)

test('rosette draws every ring closed and inside its viewBox', () => {
  const path = rosettePath({ petals: 12, twist: 5, lines: 4 })
  expect(path.match(/M/g)).toHaveLength(12)
  expect(path.match(/Z/g)).toHaveLength(12)
  expect(Math.max(...coordinates(path).map(Math.abs))).toBeLessThanOrEqual(500)
})

test('wave spans the full width and stays inside its viewBox', () => {
  const path = wavePath(3)
  expect(path.match(/M/g)).toHaveLength(3)
  expect(Math.max(...coordinates(path))).toBe(1000)
  expect(Math.min(...coordinates(path))).toBeGreaterThanOrEqual(0)
})
