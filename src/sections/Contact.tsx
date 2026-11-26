import { ProfileLinks } from '../components/ui/ProfileLinks'
import { Reveal } from '../components/ui/Reveal'

export function Contact() {
  return (
    <section className="container content-section" aria-labelledby="contact-heading">
      <Reveal>
        <div className="contact-panel">
          <h2 id="contact-heading">Let’s connect.</h2>
          <p>I’m open to internship opportunities, technical collaborations and conversations about software engineering and technology.</p>
          <ProfileLinks contact />
        </div>
      </Reveal>
    </section>
  )
}
