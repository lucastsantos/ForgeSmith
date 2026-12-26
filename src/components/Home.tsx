import { useI18n } from '../i18n'
import { cover, featured } from '../lib/art'
import type { Card } from '../lib/data'
import { Icon } from './Icon'
import { SearchBox } from './SearchBox'
import { ManaPips } from './Symbols'

export function Home({ cards, onSelect }: { cards: Card[]; onSelect: (card: Card) => void }) {
  const { t } = useI18n()
  const dragon = cards.find((card) => card.name === cover.name)

  return (
    <>
      <section className="home-hero">
        <div className="home-copy">
          <p className="eyebrow">{t.home.eyebrow}</p>
          <h1>{t.home.title}<br />{t.home.titleSecond} <em>{t.home.titleAccent}</em></h1>
          <p className="home-lead">{t.home.lead}</p>
          <SearchBox cards={cards} onSelect={onSelect} hero />
        </div>
        <button className="credit" onClick={() => dragon && onSelect(dragon)} disabled={!dragon}>
          <Icon name="star" />
          <span>{cover.name}<small>{t.home.artBy(cover.artist)}</small></span>
        </button>
      </section>
      <section className="featured" aria-labelledby="featured-title">
        <div className="section-heading">
          <h2 id="featured-title">{t.home.examples}</h2>
          <span className="rule" />
          <button
            className="action"
            disabled={!cards.length}
            onClick={() => onSelect(cards[Math.floor(Math.random() * cards.length)])}
          >
            <Icon name="random" />{t.home.random}
          </button>
        </div>
        <div className="featured-grid">
          {featured.map(({ name, art, artist }) => {
            const card = cards.find((entry) => entry.name === name)
            return card && (
              <button key={name} className="featured-card" onClick={() => onSelect(card)}
                aria-label={t.home.viewStrategy(name)} title={t.home.artBy(artist)}>
                <img src={art} alt="" />
                <span className="caption"><ManaPips mask={card.mask} />{name}</span>
              </button>
            )
          })}
        </div>
      </section>
    </>
  )
}
