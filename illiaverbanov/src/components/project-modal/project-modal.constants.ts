import type { ProjectDomain } from '../../data/types'

export const PROJECT_MODAL_WIDTH = 720

export const CONTRIBUTIONS_TITLE = 'What I shipped'

/* Which wing of the Exhibition Hall the work hangs in. */
export const WING_BY_DOMAIN: Record<ProjectDomain, string> = {
  web3: 'Web3 wing',
  gamedev: 'Gamedev wing',
}

export const FALLBACK_CAPTION = 'Exhibition Hall'
