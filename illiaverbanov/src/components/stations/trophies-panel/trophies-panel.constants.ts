import { PAL, SHADE } from '../../../game/palette'

export const CUP_PX = 4

// 12x12 pixel cup
export const CUP_GRID = [
  'YYYYYYYY....',
  'YKKKKKKKY...',
  'YKYYYYYYK...',
  'YKYYYYYYK.YY',
  'YKYYYYYYKYYY',
  'YKYYYYYYK.YY',
  'YKYYYYYYK...',
  '.YKKKKKKY...',
  '..YYYYYY....',
  '..YKKKKKY...',
  '.YYYYYYYYY..',
  '.KKKKKKKKK..',
] as const

/* Sprite colours come from the locked game palette — this is artwork, not chrome. */
export const CUP_COLORS = {
  '.': 'transparent',
  Y: PAL.primary,
  K: SHADE.ink,
} as const

export const TROPHIES_INTRO = 'Notable achievements collected along the way.'
