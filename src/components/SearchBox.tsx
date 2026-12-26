import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { Card } from '../lib/data'
import { normalize } from '../lib/format'
import { useI18n } from '../i18n'
import { Icon } from './Icon'
import { ManaCost, ManaPips } from './Symbols'

interface Props {
  cards: Card[]
  onSelect: (card: Card) => void
  hero?: boolean
}

const MAX_RESULTS = 8

export function SearchBox({ cards, onSelect, hero }: Props) {
  const { t } = useI18n()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()

  const index = useMemo(() => cards.map((card) => ({ card, key: normalize(card.name) })), [cards])

  // Every word must appear; prefix matches rank first, then word starts, then any substring.
  const results = useMemo(() => {
    const q = normalize(query)
    if (!q) return []
    const words = q.split(' ')
    const ranked: { card: Card; rank: number }[] = []
    for (const { card, key } of index) {
      if (!words.every((word) => key.includes(word))) continue
      const at = key.indexOf(words[0])
      const rank = key.startsWith(q) ? 0 : at === 0 || key[at - 1] === ' ' ? 1 : 2
      ranked.push({ card, rank })
    }
    ranked.sort((a, b) => a.rank - b.rank || a.card.name.length - b.card.name.length || a.card.name.localeCompare(b.card.name))
    return ranked.slice(0, MAX_RESULTS).map((r) => r.card)
  }, [index, query])

  const choose = (card: Card) => {
    onSelect(card)
    setQuery('')
    setOpen(false)
    inputRef.current?.blur()
  }

  useEffect(() => {
    if (hero && window.matchMedia('(pointer: fine)').matches && document.activeElement === document.body) {
      inputRef.current?.focus({ preventScroll: true })
    }

    const shortcut = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable], dialog, [popover]')) return
      event.preventDefault()
      inputRef.current?.focus()
    }
    document.addEventListener('keydown', shortcut)
    return () => document.removeEventListener('keydown', shortcut)
  }, [hero])

  const expanded = open && results.length > 0
  const placeholder = hero ? t.home.search : t.header.searchPlaceholder

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!results.length) return
      event.preventDefault()
      setOpen(true)
      const step = event.key === 'ArrowDown' ? 1 : -1
      const next = open ? Math.max(0, Math.min(active + step, results.length - 1)) : 0
      setActive(next)
      document.getElementById(`${listId}-${next}`)?.scrollIntoView({ block: 'nearest' })
    } else if (event.key === 'Escape' && open) {
      event.preventDefault()
      setOpen(false)
    }
  }

  return (
    <form className="search" role="search" onSubmit={(event) => {
      event.preventDefault()
      if (results[active]) choose(results[active])
      else inputRef.current?.focus()
    }}>
      <Icon name="search" />
      <input
        ref={inputRef}
        className="search-input"
        type="search"
        role="combobox"
        aria-expanded={expanded}
        aria-controls={expanded ? listId : undefined}
        aria-activedescendant={expanded ? `${listId}-${active}` : undefined}
        aria-label={placeholder}
        aria-autocomplete="list"
        placeholder={placeholder}
        value={query}
        autoComplete="off"
        onChange={(event) => {
          setQuery(event.target.value)
          setActive(0)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      {hero ? (
        <button type="submit" aria-label={t.home.search}><Icon name="arrow" /></button>
      ) : <kbd aria-hidden="true">/</kbd>}
      {open && query.trim() && !results.length && <p role="status" className="search-results">{t.status.noResults}</p>}
      {expanded && (
        <ul className="search-results" id={listId} role="listbox">
          {results.map((card, i) => (
            <li
              key={card.index}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              className={i === active ? 'is-active' : undefined}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(card)}
            >
              <span className="search-result-name">{card.name}</span>
              {card.type && <span className="search-result-type">{card.type}</span>}
              {card.cost === null ? (
                <ManaPips mask={card.mask} size="sm" />
              ) : (
                card.cost.length > 0 && (
                  <span className="search-result-cost">
                    <ManaCost symbols={card.cost} size="sm" />
                  </span>
                )
              )}
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}
