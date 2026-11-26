import { useEffect, useRef, useState } from 'react'
import { projects } from '../../data/projects'
import { SocialIcon } from './SocialIcon'

const eventLabels = { PushEvent: 'Push', PullRequestEvent: 'Pull request', IssuesEvent: 'Issue', CreateEvent: 'Created branch, tag, or repository' } as const
type Activity = { id: string; label: string; repository: string; date: string }
type Feed = { status: 'waiting' | 'loading' | 'error' } | { status: 'ready'; entries: Activity[] }
const dateFormatter = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function readEvents(data: unknown): Activity[] {
  if (!Array.isArray(data)) throw new Error('Unexpected GitHub response')
  return data.flatMap((event) => {
    if (!event || typeof event.type !== 'string' || !Object.hasOwn(eventLabels, event.type)
      || typeof event.id !== 'string' || typeof event.created_at !== 'string' || !Number.isFinite(Date.parse(event.created_at))
      || typeof event.repo?.name !== 'string' || !/^[\w.-]+\/[\w.-]+$/.test(event.repo.name)) return []
    return [{ id: event.id, label: eventLabels[event.type as keyof typeof eventLabels], repository: event.repo.name, date: event.created_at }]
  }).slice(0, 4)
}

export default function GitHubActivity({ profileUrl }: { profileUrl: string }) {
  const section = useRef<HTMLElement>(null)
  const [feed, setFeed] = useState<Feed>({ status: 'waiting' })
  const username = new URL(profileUrl).pathname.split('/').filter(Boolean)[0]

  useEffect(() => {
    const element = section.current
    if (!element || !username) return
    const controller = new AbortController()
    let timeout: number
    let alive = true
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setFeed({ status: 'loading' })
      timeout = window.setTimeout(() => controller.abort(), 8000)
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=20`, {
        signal: controller.signal,
        headers: { Accept: 'application/vnd.github+json' },
      }).then(async (response) => {
        if (!response.ok) throw new Error('Unable to load activity')
        const entries = readEvents(await response.json())
        if (alive) setFeed({ status: 'ready', entries })
      }).catch(() => {
        if (alive) setFeed({ status: 'error' })
      }).finally(() => window.clearTimeout(timeout))
    }, { rootMargin: '120px' })
    observer.observe(element)
    return () => {
      alive = false
      observer.disconnect()
      controller.abort()
      window.clearTimeout(timeout)
    }
  }, [username])

  return (
    <section ref={section} className="github-activity" aria-labelledby="github-activity-heading">
      <h3 id="github-activity-heading"><SocialIcon name="github" /> GitHub activity</h3>
      <div className="github-feed" aria-live="polite">
        {feed.status === 'loading' && <p>Loading recent public activity…</p>}
        {feed.status === 'error' && <p>Recent activity is temporarily unavailable.</p>}
        {feed.status === 'ready' && (feed.entries.length
          ? <ul className="github-events">{feed.entries.map((entry) => (
            <li key={entry.id}>
              <span>{entry.label}</span>
              <a href={`https://github.com/${entry.repository}`} target="_blank" rel="noopener noreferrer">{entry.repository}</a>
              <time dateTime={entry.date}>{dateFormatter.format(new Date(entry.date))}</time>
            </li>
          ))}</ul>
          : <p>No recent public contributions are available.</p>)}
      </div>
      <ul className="github-repositories" aria-label="Repository highlights">
        {projects.filter((project) => project.repository).map(({ id, title, repository }) => <li key={id}><a href={repository} target="_blank" rel="noopener noreferrer">{title}</a></li>)}
        <li><a href={profileUrl} target="_blank" rel="noopener noreferrer">GitHub profile</a></li>
      </ul>
    </section>
  )
}
