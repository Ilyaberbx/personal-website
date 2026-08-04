import type { ControlLegendItem } from './types'

export const UI_COPY = {
  intro: {
    caption: 'Interactive · Canvas · 2026',
    cta: 'Enter the room',
    ctaPlain: 'Read the catalogue',
    keyHint: 'Press any key to enter · P for the catalogue',
    eraSuffix: 'Working since 2021',
  },
  controls: {
    legend: [
      { key: 'WASD', label: 'move' },
      { key: 'E', label: 'interact' },
      { key: 'ESC', label: 'close' },
    ] satisfies ControlLegendItem[],
  },
  world: {
    canvasAria:
      'Pixel-art world. Drag to walk, tap a building to enter, or use WASD on desktop.',
    plate: {
      caption: 'On view',
    },
    hintDesktop: 'WASD to move · E to interact · Esc to close',
    hintTouch: 'Drag to walk · tap a building to enter',
  },
  dialog: {
    interactKey: 'E',
  },
  npc: {
    caption: 'In conversation',
    btnNext: 'Continue',
    btnFarewell: 'Take my leave',
  },
  contact: {
    intro: 'Send a raven. I respond within a day or two.',
    availability: {
      lead: 'Currently working at',
      org: 'Decentra',
      tail: '— open to interesting Web3 / fullstack collaborations and contracts.',
    },
  },
  plain: {
    caption: 'Catalogue',
    heroCaption: 'The artist',
  },
  touchpad: {
    aria: {
      up: 'Move up',
      down: 'Move down',
      left: 'Move left',
      right: 'Move right',
      action: 'Interact',
    },
  },
} as const
