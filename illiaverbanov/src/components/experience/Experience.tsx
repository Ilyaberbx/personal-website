import { positions } from '../../data/positions'
import { stack } from '../../data/profile'
import styles from './experience.module.css'

export function Experience() {
  return (
    <section id="experience" className="section wrap">
      <h2>Experience</h2>
      <ul className={styles.list}>
        {positions.map(({ organisation, role, period, summary }) => (
          <li key={organisation} className={styles.row}>
            <div>
              <h3>{organisation}</h3>
              <p>{role}</p>
            </div>
            <div className={styles.summary}>
              {summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className={styles.period}>{period}</p>
          </li>
        ))}
        <li className={styles.row}>
          <h3>Stack</h3>
          <p className={styles.summary}>{stack}</p>
        </li>
      </ul>
    </section>
  )
}
