import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { skills } from '../../data/skills'
import { leadership, work } from '../../data/experience'
import { ToolDialog } from './ToolDialog'

const commands = {
  help: 'List portfolio commands',
  whoami: 'View my profile',
  skills: 'Browse technical skills',
  projects: 'List selected projects',
  education: 'View academic background',
  experience: 'View work and leadership',
  contact: 'Get contact details',
  social: 'Find public profiles',
  status: 'View portfolio information',
  clear: 'Clear terminal output',
  exit: 'Close the terminal',
} as const

type Command = keyof typeof commands
const names = Object.keys(commands) as Command[]

const responses: Record<Exclude<Command, 'clear' | 'exit'>, () => string[]> = {
  help: () => names.map((name) => `${name} — ${commands[name]}`),
  whoami: () => [profile.name, profile.role, profile.introduction],
  skills: () => skills.map(({ category, items }) => `${category}: ${items.join(', ')}`),
  projects: () => projects.map(({ title, subtitle, overview }) => `${title}${subtitle ? ` — ${subtitle}` : ''}: ${overview}`),
  education: () => [profile.degree, profile.university, `Expected graduation: ${profile.graduation}`, ...profile.achievements.map(({ label, value }) => `${label}: ${value}`)],
  experience: () => [...work.map(({ title, organisation, period }) => `${title}, ${organisation} (${period})`), ...leadership.map(({ organisation, role }) => `${role}, ${organisation}`)],
  contact: () => [profile.email, profile.phone.label],
  social: () => [profile.github, profile.linkedin].filter((url): url is string => Boolean(url)),
  status: () => ['Portfolio interactive mode', `${projects.length} selected projects`, 'Commands display predefined portfolio information.'],
}

export default function DeveloperTerminal({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [position, setPosition] = useState<number | null>(null)
  const [output, setOutput] = useState<{ id: number; command: string; lines: string[] }[]>([])
  const field = useRef<HTMLInputElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const draft = useRef('')
  const nextId = useRef(0)
  const suggestions = names.filter((name) => name.startsWith(input.trim().toLowerCase()) && name !== input.trim().toLowerCase())

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [output])

  function execute(value: string) {
    const raw = value.trim()
    if (!raw) return
    const command = raw.toLowerCase()
    setHistory((previous) => [...previous.slice(-49), raw])
    setInput('')
    setPosition(null)
    if (command === 'exit') {
      onClose()
      return
    }
    if (command === 'clear') {
      setOutput([])
      return
    }
    const lines = Object.hasOwn(responses, command)
      ? responses[command as keyof typeof responses]()
      : ['Unknown command. Type help for available commands.']
    const id = nextId.current++
    setOutput((previous) => [...previous.slice(-49), { id, command: raw, lines }])
  }

  return (
    <ToolDialog title="Developer terminal" onClose={onClose}>
      <div className="terminal-log" ref={log} role="log" aria-label="Terminal output" tabIndex={0}>
        <p>Type <code>help</code> to see the available commands.</p>
        {output.map(({ id, command, lines }) => (
          <div key={id} className="terminal-entry">
            <p className="terminal-prompt">› {command}</p>
            {lines.map((line, index) => <p key={index}>{line}</p>)}
          </div>
        ))}
      </div>
      <form className="terminal-form" onSubmit={(event) => { event.preventDefault(); execute(input) }}>
        <label htmlFor="terminal-command">Command</label>
        <input
          ref={field}
          id="terminal-command"
          value={input}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          onChange={(event) => { setInput(event.currentTarget.value); setPosition(null) }}
          onKeyDown={(event) => {
            if (event.key === 'Tab' && !event.shiftKey && input.trim() && suggestions.length === 1) {
              event.preventDefault()
              setInput(suggestions[0])
              return
            }
            if ((event.key !== 'ArrowUp' && event.key !== 'ArrowDown') || !history.length) return
            event.preventDefault()
            if (position === null) draft.current = input
            const next = Math.max(0, Math.min(history.length, (position ?? history.length) + (event.key === 'ArrowUp' ? -1 : 1)))
            setPosition(next === history.length ? null : next)
            setInput(history[next] ?? draft.current)
          }}
        />
        <button className="button button-primary" type="submit">Run</button>
      </form>
      {!!suggestions.length && <div className="terminal-suggestions" aria-label="Suggested commands">
        {suggestions.map((name) => <button key={name} type="button" onClick={() => { setInput(name); field.current?.focus() }}>{name}</button>)}
      </div>}
    </ToolDialog>
  )
}
