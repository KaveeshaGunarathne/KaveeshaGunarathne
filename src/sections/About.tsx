import { GraduationCap, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal } from '../components/ui/Reveal'

export function About() {
  return (
    <section className="container content-section about" aria-labelledby="about-heading">
      <Reveal>
        <h2 id="about-heading">About me</h2>
        <p>{profile.about}</p>
      </Reveal>
      <div className="education">
        {profile.photo && <img className="profile-photo" {...{
          src: profile.photo.previewSrc ?? profile.photo.src,
          alt: profile.photo.alt,
          width: profile.photo.width,
          height: profile.photo.height,
        }} loading="lazy" decoding="async" />}
        <div className="fact">
          <GraduationCap size={20} aria-hidden="true" />
          <div>
            <h3>{profile.degree}</h3>
            <p>{profile.university}</p>
            <p>Expected graduation {profile.graduation}</p>
          </div>
        </div>
        <div className="fact">
          <MapPin size={20} aria-hidden="true" />
          <p>Based in {profile.location}</p>
        </div>
      </div>
      <Reveal>
        <dl className="achievement-grid">
          {profile.achievements.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
