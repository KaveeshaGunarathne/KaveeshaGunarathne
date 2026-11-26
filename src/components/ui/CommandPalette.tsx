import { useEffect, useId, useState } from 'react'
import { ToolDialog } from './ToolDialog'

export interface PaletteAction {
  label: string
  detail: string
  keywords?: string
  execute: () => void
}

export default function CommandPalette({ actions, onClose }: { actions: PaletteAction[]; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const listId = useId()
  const words = query.toLowerCase().trim().split(/\s+/)
  const matches = actions.filter(({ label, detail, keywords }) => {
    const text = `${label} ${detail} ${keywords ?? ''}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })

  useEffect(() => {
    document.getElementById(`${listId}-${index}`)?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [index, listId])

  function select(action?: PaletteAction) {
    if (!action) return
    onClose()
    action.execute()
  }

  return (
    <ToolDialog title="Command palette" onClose={onClose}>
      <label className="sr-only" htmlFor={`${listId}-search`}>Search portfolio actions</label>
      <input
        id={`${listId}-search`}
        className="palette-input"
        placeholder="Search sections, projects, and actions"
        role="combobox"
        aria-controls={listId}
        aria-expanded="true"
        aria-autocomplete="list"
        aria-activedescendant={matches.length ? `${listId}-${index}` : undefined}
        autoComplete="off"
        value={query}
        onChange={(event) => { setQuery(event.currentTarget.value); setIndex(0) }}
        onKeyDown={(event) => {
          if (!matches.length) return
          if (event.key === 'Enter') {
            event.preventDefault()
            select(matches[index])
          } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            const step = event.key === 'ArrowDown' ? 1 : -1
            setIndex((current) => (current + step + matches.length) % matches.length)
          }
        }}
      />
      <ul className="palette-results" id={listId} role="listbox" aria-label="Portfolio actions">
        {matches.map((action, i) => (
          <li key={action.label} id={`${listId}-${i}`} role="option" aria-selected={i === index} onClick={() => select(action)}>
            <span>{action.label}</span><small>{action.detail}</small>
          </li>
        ))}
      </ul>
      {!matches.length && <p className="palette-empty" role="status">No matching actions.</p>}
    </ToolDialog>
  )
}
