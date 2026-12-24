import { profile } from '../../data/profile'
import { wavePath } from '../../lib/guilloche'
import { ContactActions } from '../shared/ContactActions'
import { RosetteArt } from '../shared/RosetteArt'
import { HERO_ROSETTE, HERO_WAVE_LINES, IRIS_ID, IRIS_STROKE, NAV_LINKS } from './hero.constants'
import styles from './hero.module.css'
import { useHero } from './use-hero'

export function Hero() {
  const { irisRef, handlePointerMove } = useHero()

  return (
    <header className={styles.note} onPointerMove={handlePointerMove}>
      <svg className={styles.wave} viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient ref={irisRef} id={IRIS_ID} gradientUnits="userSpaceOnUse" x1="-500" x2="500" y1="0" y2="0">
            <stop offset="0" className={styles.irisTeal} />
            <stop offset=".5" className={styles.irisViolet} />
            <stop offset="1" className={styles.irisRose} />
          </linearGradient>
        </defs>
        <path d={wavePath(HERO_WAVE_LINES)} fill="none" stroke={IRIS_STROKE} strokeWidth={0.9} vectorEffect="non-scaling-stroke" />
      </svg>
      <RosetteArt rosette={HERO_ROSETTE} className={styles.rosette} stroke={IRIS_STROKE} />
      <nav className={styles.nav} aria-label="Sections">
        <span className={`display ${styles.monogram}`} aria-hidden="true">
          {profile.monogram}
        </span>
        {NAV_LINKS.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <div className={styles.title}>
        <h1>{profile.name}</h1>
        <p>{profile.headline}</p>
        <ContactActions emailLabel="Email me" />
      </div>
      <div className={styles.foot}>
        <span>{profile.location}</span>
        <span>{profile.tenure}</span>
      </div>
    </header>
  )
}
