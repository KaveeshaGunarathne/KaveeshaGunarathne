import { GraduationCap, MapPin } from 'lucide-react'
import { profile } from '../data/profile'

export function About() {
  return (
    <section id="about" className="container content-section about" tabIndex={-1} aria-labelledby="about-heading">
      <div>
        <h2 id="about-heading">About me</h2>
        <p>{profile.about}</p>
      </div>
      <div className="education">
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
    </section>
  )
}
