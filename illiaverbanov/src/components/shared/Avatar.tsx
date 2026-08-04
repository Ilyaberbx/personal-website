import { PAL, SHADE } from '../../game/palette'
import { PixelArt } from './PixelArt'

const AVATAR_PX = 6

const AVATAR_GRID = [
  '................',
  '................',
  '.....HHHHHH.....',
  '....HSSSSSSH....',
  '....SSSSSSSS....',
  '....SKSSKSSS....',
  '....SSSSSSSS....',
  '....XSSSSSSX....',
  '...SPPPPPPPPS...',
  '...SPPPPPPPPS...',
  '...SPPPPPPPPS...',
  '...SKKKKKKKKS...',
  '....DDDDDDDD....',
  '.....KKKKKK.....',
  '.....KK..KK.....',
  '.....KK..KK.....',
] as const

/* Sprite colours come from the locked game palette — this is artwork, not chrome. */
const AVATAR_COLORS = {
  '.': 'transparent',
  B: PAL.bg,
  S: PAL.text,
  X: PAL.border,
  H: SHADE.bgDark,
  P: PAL.primary,
  D: SHADE.primaryDark,
  C: PAL.secondary,
  K: SHADE.ink,
} as const

type Props = {
  px?: number
}

/* Lighting is the room's job — each surface casts its own shadow on the sprite. */
export function Avatar({ px = AVATAR_PX }: Props = {}) {
  return <PixelArt grid={AVATAR_GRID} colors={AVATAR_COLORS} px={px} />
}
