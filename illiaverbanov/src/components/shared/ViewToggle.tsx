import type { ReactElement } from 'react'

type ViewToggleTarget = 'game' | 'plain'

type Props = {
  target: ViewToggleTarget
  onClick: () => void
  className?: string
}

const LABEL_BY_TARGET: Record<ViewToggleTarget, string> = {
  game: 'Enter the room',
  plain: 'Read the catalogue',
}

const SHORT_LABEL_BY_TARGET: Record<ViewToggleTarget, string> = {
  game: 'The room',
  plain: 'Catalogue',
}

/* A lit screen on the wall, and a folded catalogue page — the two rooms, as marks. */
const GLYPH_BY_TARGET: Record<ViewToggleTarget, ReactElement> = {
  game: (
    <svg
      className="view-toggle__icon"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
      <rect x="1.5" y="2.5" width="13" height="9" />
      <path d="M5.5 14h5M8 11.5V14" />
    </svg>
  ),
  plain: (
    <svg
      className="view-toggle__icon"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
      <path d="M3 1.5h6l4 4v9H3z" />
      <path d="M9 1.5v4h4M5.5 8.5h5M5.5 11h3" />
    </svg>
  ),
}

export function ViewToggle({ target, onClick, className = '' }: Props) {
  const label = LABEL_BY_TARGET[target]

  return (
    <button
      type="button"
      className={`view-toggle ${className}`}
      onClick={onClick}
      aria-label={label}
    >
      {GLYPH_BY_TARGET[target]}
      <span className="view-toggle__label">{SHORT_LABEL_BY_TARGET[target]}</span>
    </button>
  )
}
