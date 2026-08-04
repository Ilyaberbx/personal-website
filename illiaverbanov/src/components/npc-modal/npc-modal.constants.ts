import { PAL, SHADE } from '../../game/palette'

export const BARD_PX = 5

// 16x16 NPC face matching the in-world sprite.
export const BARD_GRID = [
  '....HHHHHHHH....',
  '...HPPPPPPPPH...',
  '...HSSSSSSSSh...',
  '...SSSSSSSSSS...',
  '...SKSSSSKSSS...',
  '...SSSSSSSSSS...',
  '...SBBSSSSBSS...',
  '...XBBBBBBBBX...',
  '..CCCCCCCCCCCC..',
  '..CCCCCCCCCCWWC.',
  '..CCCCCCCCCWYWC.',
  '..CCCCCCCCCWWWC.',
  '..CCCCCCCCCCCCC.',
  '..DDDDDDDDDDDDD.',
  '...KKKK....KKKK.',
  '...KKKK....KKKK.',
] as const

/* Sprite colours come from the locked game palette — this is artwork, not chrome. */
export const BARD_COLORS = {
  '.': 'transparent',
  H: SHADE.bgDark,
  P: PAL.secondary,
  h: SHADE.bgDark,
  S: PAL.text,
  K: SHADE.ink,
  B: PAL.border,
  X: PAL.border,
  C: PAL.secondary,
  D: SHADE.primaryDark,
  W: SHADE.treeBark,
  Y: PAL.primary,
} as const

export const NPC_MODAL_WIDTH = 620
