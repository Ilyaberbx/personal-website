import { profile, UI_COPY } from '../../data'
import { Avatar } from '../shared/Avatar'
import { ControlsLegend } from './ControlsLegend'
import { INTRO_AVATAR_PX } from './intro-screen.constants'
import { useIntroScreen } from './use-intro-screen'
import type { IntroTarget } from './use-intro-screen'
import styles from './intro-screen.module.css'

type Props = {
  onEnter: (target: IntroTarget) => void
}

export function IntroScreen({ onEnter }: Props) {
  useIntroScreen(onEnter)

  return (
    <div className={styles.intro} role="presentation">
      <div className={styles.inner}>
        <div className={styles.sprite} aria-hidden="true">
          <Avatar px={INTRO_AVATAR_PX} />
        </div>

        <div className={styles.titleBlock}>
          <p className={styles.caption}>{UI_COPY.intro.caption}</p>
          <h1 className={styles.name}>{profile.name}</h1>
          <p className={styles.role}>{profile.title}</p>
        </div>

        <div className={styles.ctaRow}>
          <button
            type="button"
            className={`${styles.cta} ${styles.ctaPrimary}`}
            onClick={() => onEnter('game')}
          >
            {UI_COPY.intro.cta}
          </button>
          <button
            type="button"
            className={`${styles.cta} ${styles.ctaSecondary}`}
            onClick={() => onEnter('plain')}
          >
            {UI_COPY.intro.ctaPlain}
          </button>
        </div>

        <p className={styles.keyHint}>{UI_COPY.intro.keyHint}</p>

        <div className={styles.footer}>
          <div className={styles.controls}>
            <ControlsLegend items={UI_COPY.controls.legend} />
          </div>
          <p className={styles.location}>
            {profile.location} · {UI_COPY.intro.eraSuffix}
          </p>
        </div>
      </div>
    </div>
  )
}
