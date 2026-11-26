import { Award, BriefcaseBusiness, ChevronDown, Users } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { certifications, journey, leadership, work } from '../data/experience'
import { profile } from '../data/profile'

const MediaGallery = lazy(() => import('../components/ui/MediaGallery'))

export function Experience() {
  return (
    <section className="container content-section experience" aria-labelledby="experience-heading">
      <Reveal>
        <h2 id="experience-heading">Beyond the Code</h2>
        <p className="experience-intro">Professional experience, continuous learning, and leadership.</p>
      </Reveal>
      <div className="experience-grid">
        <Reveal>
          <section className="experience-group project-accent" data-accent="indigo">
            <h3><BriefcaseBusiness size={20} aria-hidden="true" /> Work Experience</h3>
            <ul>
              {work.map(({ title, organisation, period, description }) => (
                <li key={title}>
                  <h4>{title}</h4>
                  <p className="experience-meta">{organisation} · {period}</p>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <Reveal>
          <section className="experience-group project-accent" data-accent="violet">
            <h3><Award size={20} aria-hidden="true" /> Certifications</h3>
            <ul>
              {certifications.map(({ title, issuer, year, url, image }) => (
                <li key={title}>
                  <h4>{title}</h4>
                  <p className="experience-meta">{issuer}{year && ` · ${year}`}</p>
                  {image && <Suspense><MediaGallery images={[image]} label={title} /></Suspense>}
                  {url && <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`View credential for ${title}`}>View Credential</a>}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <Reveal>
          <section className="experience-group project-accent" data-accent="teal">
            <h3><Users size={20} aria-hidden="true" /> Leadership & Activities</h3>
            <ul>
              {leadership.map(({ organisation, role, description }) => (
                <li key={organisation}>
                  <h4>{organisation}</h4>
                  <p className="experience-meta">{role}</p>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>
      {!!journey.length && (
        <details className="portfolio-journey">
          <summary>Academic and professional journey <ChevronDown size={17} aria-hidden="true" /></summary>
          <ol>
            {journey.map(({ period, title, detail }) => (
              <li key={title}><span>{period}</span><strong>{title}</strong><p>{detail}</p></li>
            ))}
          </ol>
        </details>
      )}
      {!!profile.exploring?.length && (
        <div className="portfolio-exploring">
          <h3>Currently exploring</h3>
          <ul className="technologies">{profile.exploring.map((topic) => <li key={topic}>{topic}</li>)}</ul>
        </div>
      )}
    </section>
  )
}
