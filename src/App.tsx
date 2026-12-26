import { useEffect, useMemo, useState } from 'react'
import { BestStrategy } from './components/BestStrategy'
import { CombosTable } from './components/CombosTable'
import { EditionRanking } from './components/EditionRanking'
import { FilterBreakdown } from './components/FilterBreakdown'
import { Home } from './components/Home'
import { Topbar } from './components/Topbar'
import { LOCALES, useI18n, type Locale } from './i18n'
import { cardImageUrl, cover, illustration } from './lib/art'
import { loadSmithData, type Card, type SmithData } from './lib/data'
import { computeStrategy, type Currency, type Strategy } from './lib/smith'

const cardFromHash = (data: SmithData) => {
  const name = decodeURIComponent(window.location.hash.slice(1))
  return data.cards.find((card) => card.name === name) ?? null
}

function CardDetails({ strategy, currency }: { strategy: Strategy; currency: Currency }) {
  const [expanded, setExpanded] = useState(false)
  const viewCombinations = () => {
    setExpanded(true)
    // The hash belongs to the card route, so jumping to the table must not change it.
    const table = document.getElementById('combinations')
    table?.focus({ preventScroll: true })
    table?.scrollIntoView()
  }

  return (
    <>
      <BestStrategy strategy={strategy} currency={currency} />
      <EditionRanking strategy={strategy} currency={currency} onViewCombos={viewCombinations} />
      <FilterBreakdown strategy={strategy} currency={currency} />
      <CombosTable strategy={strategy} expanded={expanded} onToggle={() => setExpanded(!expanded)} />
    </>
  )
}

export default function App() {
  const { t, number, dateTime, locale, setLocale } = useI18n()
  const [data, setData] = useState<SmithData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [card, setCard] = useState<Card | null>(null)
  const [currency, setCurrency] = useState<Currency>('gold')
  const [modifier, setModifier] = useState(1)

  useEffect(() => {
    loadSmithData()
      .then((loaded) => {
        setData(loaded)
        setCard(cardFromHash(loaded))
      })
      .catch((e: Error) => setError(e.message))
  }, [])

  useEffect(() => {
    if (!data) return
    const onHashChange = () => setCard(cardFromHash(data))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [data])

  const select = (next: Card) => {
    window.location.hash = encodeURIComponent(next.name)
    window.scrollTo({ top: 0 })
  }

  const strategy = useMemo(
    () => (data && card ? computeStrategy(data, card, currency, modifier) : null),
    [data, card, currency, modifier],
  )

  const art = card ? illustration(card.name)?.art : cover.art
  return (
    <div className={strategy ? 'app details' : 'app home'}>
      <div className="backdrop" aria-hidden="true">
        {card && !art
          ? <div className="scan-art" style={{ backgroundImage: `url("${cardImageUrl(card.name)}")` }} />
          : <div style={{ backgroundImage: `url("${art}")` }} />}
      </div>
      <Topbar
        cards={card ? data?.cards : undefined}
        onSelect={select}
        currency={currency}
        onCurrency={setCurrency}
        modifier={modifier}
        onModifier={setModifier}
      />

      <main className="wrap main">
        {error && <p className="notice">{t.status.loadError(error)}</p>}
        {!data && !error && <p className="notice">{t.status.loading}</p>}
        {data && !strategy && <Home cards={data.cards} onSelect={select} />}
        {strategy && <CardDetails key={strategy.card.name} strategy={strategy} currency={currency} />}
      </main>

      <footer className="wrap footer">
        <div>
          {strategy && <p><strong>{t.footer.formulaLabel}</strong>{t.footer.formula}</p>}
          {data && (
            <p>
              {t.footer.data({
                cards: number(data.meta.cardCount),
                editions: number(data.meta.editionCount),
                commit: data.meta.forgeCommit,
                date: dateTime(data.meta.generatedAt),
              })}
            </p>
          )}
        </div>
        <div className="language" role="group" aria-label={t.footer.language}>
          {(Object.keys(LOCALES) as Locale[]).map((value) => (
            <button
              key={value}
              lang={value}
              aria-pressed={value === locale}
              onClick={() => setLocale(value)}
            >
              {LOCALES[value].languageName}
            </button>
          ))}
        </div>
      </footer>
    </div>
  )
}
