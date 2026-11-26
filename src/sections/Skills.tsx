import { skills } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="container content-section" tabIndex={-1} aria-labelledby="skills-heading">
      <h2 id="skills-heading">Technical skills</h2>
      <dl className="skills-grid">
        {skills.map(({ category, items }) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
