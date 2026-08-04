import type { CSSProperties, ReactNode } from 'react'
import { useWallLabel } from './use-wall-label'
import styles from './wall-label.module.css'

type Props = {
  title?: string
  caption?: string
  onClose?: () => void
  children: ReactNode
  className?: string
  width?: number | string
}

export function WallLabel({
  title,
  caption,
  onClose,
  children,
  className = '',
  width,
}: Props) {
  const { labelRef } = useWallLabel(onClose)

  const isFixedNumericWidth = typeof width === 'number'
  const sizeStyle: CSSProperties = isFixedNumericWidth
    ? { width: '100%', maxWidth: width }
    : { width: width ?? '100%', maxWidth: '100%' }

  return (
    <div
      ref={labelRef}
      className={`${styles.label} ${className}`}
      style={sizeStyle}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      tabIndex={-1}
    >
      <div className={styles.head}>
        <div className={styles.heading}>
          {caption && <p className={styles.caption}>{caption}</p>}
          {title && <h2 className={styles.title}>{title}</h2>}
        </div>
        {onClose && (
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close"
          >
            <svg
              className={styles.closeGlyph}
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        )}
      </div>
      {children}
    </div>
  )
}
