import { useEffect, useRef } from 'react'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

const ESCAPE_KEY = 'Escape'
const TAB_KEY = 'Tab'

function getFocusableChildren(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
}

/**
 * A wall label is a modal surface: it takes focus when it opens, keeps Tab inside
 * itself while it is open, closes on Escape, and hands focus back where it found it.
 */
export function useWallLabel(onClose?: () => void) {
  const labelRef = useRef<HTMLDivElement | null>(null)
  const closeRef = useRef(onClose)

  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const label = labelRef.current
    if (!label) return

    const previouslyFocused = document.activeElement
    const isRestorable = previouslyFocused instanceof HTMLElement

    const firstFocusable = getFocusableChildren(label)[0]
    const initialTarget = firstFocusable ?? label
    initialTarget.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      const isEscape = event.key === ESCAPE_KEY
      if (isEscape) {
        event.stopPropagation()
        closeRef.current?.()
        return
      }

      const isTab = event.key === TAB_KEY
      if (!isTab) return

      const focusable = getFocusableChildren(label)
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const isLeavingBackwards = event.shiftKey && document.activeElement === first
      const isLeavingForwards = !event.shiftKey && document.activeElement === last

      if (isLeavingBackwards) {
        event.preventDefault()
        last.focus()
        return
      }

      if (isLeavingForwards) {
        event.preventDefault()
        first.focus()
      }
    }

    label.addEventListener('keydown', handleKeyDown)

    return () => {
      label.removeEventListener('keydown', handleKeyDown)
      if (!isRestorable) return
      previouslyFocused.focus()
    }
  }, [])

  return { labelRef }
}
