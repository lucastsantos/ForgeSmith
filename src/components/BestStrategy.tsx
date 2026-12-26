import { useI18n } from '../i18n'
import type { Currency, Strategy } from '../lib/smith'
import { RecommendedFilters } from './Filters'
import { Icon } from './Icon'
import { CardImage, ManaPips } from './Symbols'

export function BestStrategy({ strategy, currency }: { strategy: Strategy; currency: Currency }) {
  const { t, number } = useI18n()
  const { best, card, editions } = strategy
  const unit = t.common.currency[currency]

  return (
    <section className="strategy" aria-labelledby="card-name">
      <div className="card-frame"><CardImage name={card.name} /></div>
      <header className="card-head">
        <p className="card-meta eyebrow">
          <ManaPips mask={card.mask} size="sm" />
          <span>{t.filters.cmc} {card.cmc}</span>
          <span>{t.rarity[card.rarity]}</span>
          <span>{t.card.editionsInSmith(number(editions.length - 1), editions.length - 1)}</span>
        </p>
        <h1 id="card-name">{card.name}</h1>
      </header>
      <div className="strategy-body">
        <div className="cost">
          <h2 className="eyebrow">{t.best.title}</h2>
          <p><Icon name={currency} />{number(best.expected)} <small>{unit}</small></p>
        </div>
        <RecommendedFilters card={card} combo={best} />
        <dl className="stats">
          <div>
            <dt>{t.best.pool}</dt>
            <dd>{number(best.pool)} {t.common.cards(best.pool)}</dd>
          </div>
          <div>
            <dt>{t.best.price}</dt>
            <dd>{number(best.price)}</dd>
          </div>
          <div>
            <dt>{t.best.decline}</dt>
            <dd>{number(best.decline)}</dd>
          </div>
          <div>
            <dt>{t.best.worstCase}</dt>
            <dd>{number(best.worstCase)}</dd>
          </div>
        </dl>
        <p className="cost-note">
          {best.pool === 1
            ? t.best.onlyCard(number(best.price), unit)
            : t.best.note({
                pulls: number(best.pool),
                declines: number(best.pool - 1),
                declineCount: best.pool - 1,
                decline: number(best.decline),
                price: number(best.price),
                unit,
              })}
        </p>
      </div>
    </section>
  )
}
