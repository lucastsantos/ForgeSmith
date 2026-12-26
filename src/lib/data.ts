export type Rarity = 'C' | 'U' | 'R' | 'M' | 'L' | 'S' | 'T'

export interface Card {
  index: number
  name: string
  mask: number
  cmc: number
  rarity: Rarity
  /** Supertypes and card types only, e.g. "Legendary Creature". */
  type: string
  /** svgs.scryfall.io symbol names, with "//" between split halves; null when the data file predates costs. */
  cost: string[] | null
}

export interface Edition {
  code: string
  name: string
  type: string
  date: string
  icon: string
  cards: number[]
  rarities: string
}

export interface SmithData {
  meta: { forgeCommit: string; generatedAt: string; cardCount: number; editionCount: number }
  cards: Card[]
  editions: Edition[]
  editionsByCard: number[][]
}

// typeIndex/cost (and types) are missing from files generated before they were added.
interface RawData {
  meta: SmithData['meta']
  types?: string[]
  cards: [name: string, mask: number, cmc: number, rarity: Rarity, typeIndex?: number, cost?: string][]
  editions: Edition[]
}

export async function loadSmithData(): Promise<SmithData> {
  // Revalidate every load: the server refreshes this file daily.
  const response = await fetch(`${import.meta.env.BASE_URL}data/smith.json`, { cache: 'no-cache' })
  if (!response.ok) throw new Error(`Falha ao carregar dados (${response.status})`)
  const raw: RawData = await response.json()

  const cards: Card[] = raw.cards.map(([name, mask, cmc, rarity, typeIndex, cost], index) => ({
    index,
    name,
    mask,
    cmc,
    rarity,
    type: (typeIndex !== undefined && raw.types?.[typeIndex]) || '',
    cost: cost === undefined ? null : cost.split(' ').filter(Boolean),
  }))
  const editionsByCard: number[][] = cards.map(() => [])
  raw.editions.forEach((edition, editionIndex) => {
    for (const cardIndex of edition.cards) editionsByCard[cardIndex].push(editionIndex)
  })
  return { meta: raw.meta, cards, editions: raw.editions, editionsByCard }
}
