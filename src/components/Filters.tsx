import type { Card } from '../lib/data'
import { useI18n } from '../i18n'
import { cmcBucket, type Combo } from '../lib/smith'
import { Icon } from './Icon'
import { ManaPips, SetIcon } from './Symbols'

function useFilters(card: Card, combo: Combo) {
  const { t, colorNames } = useI18n()
  return [
    { key: 'edition', label: t.filters.edition, value: combo.edition?.name ?? '', on: !!combo.edition },
    { key: 'color', label: t.filters.color, value: colorNames(card.mask), on: combo.color },
    { key: 'rarity', label: t.filters.rarity, value: t.rarity[combo.rarityCode], on: combo.rarity },
    { key: 'cmc', label: t.filters.cmc, value: cmcBucket(card.cmc), on: combo.cmc },
  ]
}

export function RecommendedFilters({ card, combo }: { card: Card; combo: Combo }) {
  const { t, locale } = useI18n()
  const filters = useFilters(card, combo)
  const values = filters.filter((filter) => filter.on).map(({ key, label, value }) =>
    key === 'cmc' ? `${label} ${value}` : value
  )
  const list = new Intl.ListFormat(locale).format(values)

  return (
    <>
      <p className="advice">
        {values.length === 0 ? t.best.noFilters : <>{t.best.enable} <strong>{list}</strong>.</>}
        {values.length > 0 && values.length < filters.length && <span>{t.best.leaveOff}</span>}
      </p>
      <dl className="filters">
        {filters.map(({ key, label, value, on }) => (
          <div key={key} className={on ? 'filter is-on' : 'filter'}>
            <dt><Icon name={on ? 'check' : 'minus'} />{label}</dt>
            <dd>
              {key === 'edition' && combo.edition && <SetIcon icon={combo.edition.icon} code={combo.edition.code} />}
              {key === 'color' && on && <ManaPips mask={card.mask} />}
              <span>{on ? value : t.filters.off}</span>
            </dd>
          </div>
        ))}
      </dl>
    </>
  )
}

export function EditionFilters({ card, combo }: { card: Card; combo: Combo }) {
  const { t } = useI18n()
  const filters = useFilters(card, combo).filter((filter) => filter.on && filter.key !== 'edition')
  return (
    <span className="rank-filters">
      {filters.length === 0 ? (combo.edition ? t.editions.onlyEdition : t.filters.none)
        : filters.map(({ label, value }) => <span key={label}>{label} <strong>{value}</strong></span>)}
    </span>
  )
}
