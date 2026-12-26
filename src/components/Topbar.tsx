import { useRef } from 'react'
import anvil from '../assets/anvil.svg'
import { useI18n } from '../i18n'
import type { Card } from '../lib/data'
import type { Currency } from '../lib/smith'
import { Icon } from './Icon'
import { SearchBox } from './SearchBox'

function Guide() {
  const { t } = useI18n()
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button className="guide-link" aria-label={t.home.guide} onClick={() => dialog.current?.showModal()}>
        <Icon name="book" />
        <span>{t.home.guide}</span>
      </button>
      <dialog className="guide" ref={dialog} aria-labelledby="guide-title">
        <form method="dialog" className="section-heading">
          <h2 id="guide-title">{t.home.guide}</h2>
          <button aria-label={t.common.close}><Icon name="close" /></button>
        </form>
        <p>{t.home.intro}</p>
        <dl>
          {t.home.rules.map((rule) => (
            <div key={rule.title}>
              <dt>{rule.title}</dt>
              <dd>{rule.text}</dd>
            </div>
          ))}
        </dl>
        <p><strong>{t.footer.formulaLabel}</strong>{t.footer.formula}</p>
      </dialog>
    </>
  )
}

interface Props {
  cards?: Card[]
  onSelect: (card: Card) => void
  currency: Currency
  onCurrency: (currency: Currency) => void
  modifier: number
  onModifier: (value: number) => void
}

export function Topbar({ cards, onSelect, currency, onCurrency, modifier, onModifier }: Props) {
  const { t, locale } = useI18n()
  const multiplier = modifier.toLocaleString(locale) + '×'
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <a className="brand" href="#" aria-label={t.header.homeLabel}>
          <img src={anvil} alt="" />ForgeSmith
        </a>
        {cards ? <SearchBox cards={cards} onSelect={onSelect} /> : <Guide />}
        <div className="settings">
          <label className="currency">
            <Icon name={currency} />
            {t.header[currency]}
            <Icon name="caret" />
            <select aria-label={t.header.currencyGroup} value={currency} onChange={(event) => onCurrency(event.target.value as Currency)}>
              <option value="gold">{t.header.gold}</option>
              <option value="shards">{t.header.shards}</option>
            </select>
          </label>
          <button className="modifier" popoverTarget="price-settings" aria-label={`${t.header.modifier} ${multiplier}`}>
            <span>{t.header.modifier}</span>
            <strong>{multiplier}</strong>
            <Icon name="caret" />
          </button>
          <div id="price-settings" popover="auto">
            <label>
              {t.header.modifier}
              <input
                type="number"
                min={0.25}
                max={3}
                step={0.05}
                defaultValue={modifier}
                aria-describedby="modifier-hint"
                onChange={(event) => {
                  const value = event.target.valueAsNumber
                  if (Number.isFinite(value)) onModifier(Math.max(0.25, value))
                }}
                onBlur={(event) => { event.target.value = String(modifier) }}
              />
            </label>
            <p id="modifier-hint">{t.header.modifierHint}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
