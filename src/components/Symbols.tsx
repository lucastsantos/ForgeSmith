import { useState } from 'react'
import { cardImageUrl } from '../lib/art'
import { colorLetters } from '../lib/format'

const SYMBOLS_URL = 'https://svgs.scryfall.io'

export function ManaPips({ mask, size = 'md' }: { mask: number; size?: 'sm' | 'md' }) {
  return (
    <span className={`pips pips-${size}`}>
      {colorLetters(mask).map((letter) => (
        <img key={letter} src={`${SYMBOLS_URL}/card-symbols/${letter}.svg`} alt={letter} loading="lazy" />
      ))}
    </span>
  )
}

export function ManaCost({ symbols, size = 'md' }: { symbols: string[]; size?: 'sm' | 'md' }) {
  return (
    <span className={`pips pips-${size}`}>
      {symbols.map((symbol, i) =>
        symbol === '//' ? (
          <span key={i} className="mana-split">
            //
          </span>
        ) : (
          <img key={i} src={`${SYMBOLS_URL}/card-symbols/${symbol}.svg`} alt={`{${symbol}}`} loading="lazy" />
        ),
      )}
    </span>
  )
}

// Anthology reprints and some digital sets share symbols with other releases.
const sharedIcons: Record<string, string> = {
  dvd: 'ddc', evg: 'dd1', gvl: 'ddd', jvc: 'dd2',
  ounk: 'planeswalker', unk: 'planeswalker', anb: 'mtga',
}

export function SetIcon({ icon, code }: { icon: string; code: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="set-icon set-icon-fallback">{code.slice(0, 3)}</span>
  return (
    <img
      className="set-icon"
      src={`${SYMBOLS_URL}/sets/${sharedIcons[icon] ?? icon}.svg`}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export function CardImage({ name }: { name: string }) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')
  if (status === 'error') {
    return (
      <div className="card-image card-image-fallback">
        <span>{name}</span>
      </div>
    )
  }
  return (
    <div className="card-image" aria-busy={status === 'loading'}>
      <img
        src={cardImageUrl(name)}
        alt={name}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
    </div>
  )
}
