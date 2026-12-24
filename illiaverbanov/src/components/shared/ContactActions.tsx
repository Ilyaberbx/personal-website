import { profile } from '../../data/profile'

type ContactActionsProps = { emailLabel: string }

export function ContactActions({ emailLabel }: ContactActionsProps) {
  return (
    <div className="actions">
      <a className="button" href={`mailto:${profile.email}`}>
        {emailLabel}
      </a>
      <a className="button button-quiet" href={profile.cvHref} download={profile.cvFileName}>
        Download CV
      </a>
    </div>
  )
}
