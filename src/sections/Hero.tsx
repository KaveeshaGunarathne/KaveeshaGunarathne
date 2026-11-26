import { FileText } from 'lucide-react'
import { ProfileLinks } from '../components/ui/ProfileLinks'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="name">
      <p className="eyebrow">{profile.role}</p>
      <h1 id="name">{profile.name}</h1>
      <p className="hero-intro">{profile.introduction}</p>
      <div className="flex flex-wrap items-center gap-3">
        <a className="button button-primary" href="#projects">View Projects</a>
        {profile.resume && <a className="button button-secondary" href={profile.resume}><FileText aria-hidden="true" size={17} />View Résumé</a>}
      </div>
      {(profile.github || profile.linkedin) && <ProfileLinks />}
    </section>
  )
}
