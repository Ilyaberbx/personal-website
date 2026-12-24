export type Rosette = { petals: number; twist: number; lines: number }

export type ResultTone = 'violet' | 'teal' | 'rose' | 'green'

export type Result = {
  metric: string
  label: string
  source: string
  tone: ResultTone
  rosette: Rosette
}

export type Position = {
  organisation: string
  role: string
  period: string
  summary: string[]
}
