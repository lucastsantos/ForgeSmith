import { useState } from 'react'
import { useI18n } from '../i18n'
import type { Currency, Strategy } from '../lib/smith'
import { EditionFilters } from './Filters'
import { Icon } from './Icon'
import { SetIcon } from './Symbols'

const COLLAPSED_ROWS = 6

interface Props {
  strategy: Strategy
  currency: Currency
  onViewCombos: () => void
}

export function EditionRanking({ strategy, currency, onViewCombos }: Props) {
  const { t, number, delta, editionType } = useI18n()
  const [expanded, setExpanded] = useState(false)
  const { editions, best, card } = strategy
  const rows = expanded ? editions : editions.slice(0, COLLAPSED_ROWS)

  return (
    <section className="section" aria-labelledby="editions-title">
      <div className="section-heading">
        <h2 id="editions-title">{t.editions.title}</h2>
        <span className="rule" />
        <button className="action" onClick={onViewCombos}>
          {t.editions.viewCombos(number(strategy.combos.length))}<Icon name="arrow" />
        </button>
      </div>
      <ol className="ranking">
        {rows.map(({ edition, best: combo }, i) => (
          <li key={edition?.code ?? '-'}>
            <details className={i === 0 ? 'rank-row is-best' : 'rank-row'}>
              <summary>
                <span className="rank-pos">{String(i + 1).padStart(2, '0')}</span>
                {edition ? <SetIcon icon={edition.icon} code={edition.code} /> : <Icon name="star" />}
                <span className="rank-name">
                  {edition ? <>{edition.name} <small>{edition.code}</small></> : t.editions.noEdition}
                </span>
                <span className="rank-cost">{number(combo.expected)} <small>{t.common.currency[currency]}</small></span>
                <span className="delta">{delta(combo.expected, best.expected)}</span>
                <Icon name="caret" />
              </summary>
              <div className="rank-detail">
                <span>
                  {edition
                    ? t.editions.meta(edition.code, editionType(edition.type), edition.date.slice(0, 4), number(edition.cards.length))
                    : t.editions.allCards}
                </span>
                <EditionFilters card={card} combo={combo} />
              </div>
            </details>
          </li>
        ))}
      </ol>
      {editions.length > COLLAPSED_ROWS && (
        <button className="link-button" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
          {expanded ? t.editions.showLess : t.editions.showAll(number(editions.length))}
        </button>
      )}
    </section>
  )
}
