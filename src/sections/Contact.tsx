import { ProfileLinks } from '../components/ui/ProfileLinks'

export function Contact() {
  return (
    <section id="contact" className="container content-section" tabIndex={-1} aria-labelledby="contact-heading">
      <div className="contact-panel">
        <h2 id="contact-heading">Let’s connect.</h2>
        <p>I’m open to internship opportunities, technical collaborations and conversations about software engineering and technology.</p>
        <ProfileLinks contact />
      </div>
    </section>
  )
}
