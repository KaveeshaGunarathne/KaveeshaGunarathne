import { FileText, Mail } from 'lucide-react'
import { profile } from '../../data/profile'

export function ProfileLinks({ contact = false }: { contact?: boolean }) {
  return (
    <div className={contact ? 'contact-links' : 'social-links'}>
      {contact && <a className="button button-primary" href={`mailto:${profile.email}`}><Mail aria-hidden="true" size={17} />{profile.email}</a>}
      {profile.github && <a href={profile.github}>GitHub</a>}
      {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
      {contact && profile.resume && <a href={profile.resume}><FileText aria-hidden="true" size={17} />View Résumé</a>}
    </div>
  )
}
