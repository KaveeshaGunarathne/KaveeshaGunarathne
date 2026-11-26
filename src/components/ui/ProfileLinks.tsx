import { Check, Copy, FileText, Mail, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile'
import { SocialIcon } from './SocialIcon'

export function ProfileLinks({ contact = false }: { contact?: boolean }) {
  const [feedback, setFeedback] = useState('')
  const timer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyEmail() {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('Email copied')
    } catch {
      setFeedback('Copy unavailable. Select the email address to copy it.')
    }
    timer.current = window.setTimeout(() => setFeedback(''), 2800)
  }

  return (
    <div className={contact ? 'contact-links' : 'social-links'}>
      {contact && (
        <div className="email-actions">
          <a className="button button-primary" href={`mailto:${profile.email}`}><Mail aria-hidden="true" size={17} />{profile.email}</a>
          <button className="project-dialog-close copy-email" type="button" aria-label="Copy email address" onClick={copyEmail}>
            {feedback === 'Email copied' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          </button>
          <span className="copy-feedback" role="status">{feedback}</span>
        </div>
      )}
      {contact && <a href={profile.phone.href}><Phone aria-hidden="true" size={17} />{profile.phone.label}</a>}
      {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer"><SocialIcon name="github" />GitHub</a>}
      {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><SocialIcon name="linkedin" />LinkedIn</a>}
      {contact && profile.resume && <a href={profile.resume}><FileText aria-hidden="true" size={17} />View Résumé</a>}
    </div>
  )
}
