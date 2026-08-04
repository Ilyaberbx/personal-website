import { ViewToggle } from '../shared/ViewToggle'
import { useHud } from './use-hud'
import styles from './hud.module.css'

type Props = {
  onSwitchView: () => void
}

export function HUD({ onSwitchView }: Props) {
  const { name, title } = useHud()

  return (
    <header className={styles.hud}>
      <div className={styles.identity}>
        <p className={styles.name}>{name}</p>
        <p className={styles.title}>{title}</p>
      </div>
      <ViewToggle target="plain" onClick={onSwitchView} />
    </header>
  )
}
