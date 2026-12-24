import { profile } from '../../data/profile'
import { ContactActions } from '../shared/ContactActions'
import { RosetteArt } from '../shared/RosetteArt'
import { CONTACT_ROSETTE } from './contact.constants'
import styles from './contact.module.css'

export function Contact() {
  return (
    <footer id="contact" className={styles.contact}>
      <RosetteArt rosette={CONTACT_ROSETTE} className={styles.rosette} />
      <div className={`wrap ${styles.body}`}>
        <h2>Contact</h2>
        <ContactActions emailLabel={profile.email} />
        <div className={styles.links}>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  )
}
