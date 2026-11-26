import { skills } from '../data/skills'
import { Reveal } from '../components/ui/Reveal'

export function Skills() {
  return (
    <section className="container content-section" aria-labelledby="skills-heading">
      <Reveal>
        <h2 id="skills-heading">Technical skills</h2>
        <dl className="skills-grid">
          {skills.map(({ category, items }) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd>{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
