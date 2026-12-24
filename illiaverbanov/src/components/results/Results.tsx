import { results } from '../../data/results'
import { RosetteArt } from '../shared/RosetteArt'
import styles from './results.module.css'

export function Results() {
  return (
    <section id="results" className="section wrap">
      <h2>Results</h2>
      <ul className={styles.list}>
        {results.map(({ metric, label, source, tone, rosette }) => (
          <li key={metric} className={`${styles.bill} ${styles[tone]}`}>
            <RosetteArt rosette={rosette} className={styles.rosette} />
            <span className={`display ${styles.metric}`}>{metric}</span>
            <p>
              {label}
              <br />
              {source}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
