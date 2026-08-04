import { UI_COPY } from '../../data'
import styles from './dialog-box.module.css'

type Props = {
  label: string
  hint: string
  variant?: 'station' | 'npc'
}

export function DialogBox({ label, hint, variant = 'station' }: Props) {
  const isNpc = variant === 'npc'
  const labelClassName = isNpc ? `${styles.label} ${styles.labelNpc}` : styles.label

  return (
    <div className={styles.dialog}>
      <p className={labelClassName}>{label}</p>
      <p className={styles.hint}>
        <kbd className={styles.key}>{UI_COPY.dialog.interactKey}</kbd>
        <span>{hint}</span>
      </p>
    </div>
  )
}
