import terminal from '../../assets/invaders-terminal.jpg'
import styles from './invaders.module.css'

export function Invaders() {
  return (
    <section id="invaders" className={`section wrap ${styles.product}`}>
      <div>
        <h2>Invaders</h2>
        <p className={styles.lead}>An AI-first trading terminal for perpetual futures. Founded in 2026, live today.</p>
        <a className="button" href="https://invaders.trade">
          Visit invaders.trade
        </a>
      </div>
      <img
        className={styles.plate}
        src={terminal}
        width={1600}
        height={1000}
        loading="lazy"
        alt="Invaders trading terminal showing a Bitcoin chart, order book and order form"
      />
    </section>
  )
}
