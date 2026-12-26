import type { Rarity } from '../lib/data'
import type { Currency } from '../lib/smith'

export const en = {
  locale: 'en',
  languageName: 'English',

  common: {
    close: 'Close',
    best: 'best',
    cards: (n: number): string => (n === 1 ? 'card' : 'cards'),
    currency: { gold: 'gold', shards: 'shards' } as Record<Currency, string>,
  },

  rarity: {
    C: 'Common',
    U: 'Uncommon',
    R: 'Rare',
    M: 'Mythic',
    L: 'Basic land',
    S: 'Special',
    T: 'Token',
  } as Record<Rarity, string>,

  colors: { W: 'White', U: 'Blue', B: 'Black', R: 'Red', G: 'Green', colorless: 'Colorless' },

  editionTypes: {
    Expansion: 'Expansion',
    Core: 'Core set',
    Commander: 'Commander',
    Duel_Deck: 'Duel Deck',
    Draft: 'Draft',
    Starter: 'Starter',
    Boxed_Set: 'Box set',
    Multiplayer: 'Multiplayer',
    Online: 'Online',
    Funny: 'Un-set',
    Other: 'Other',
  } as Record<string, string>,

  filters: { edition: 'Edition', color: 'Color', rarity: 'Rarity', cmc: 'CMC', none: 'no filters', off: 'Off' },

  header: {
    homeLabel: 'ForgeSmith, home',
    currencyGroup: 'Currency',
    gold: 'Gold',
    shards: 'Shards',
    modifier: 'Modifier',
    modifierHint: 'Price multiplier from equipped items and blessings (minimum 0.25)',
    searchPlaceholder: 'Search another card',
  },

  status: {
    noResults: 'No cards found.',
    loading: 'Loading cards…',
    loadError: (message: string) => `Could not load the data: ${message}`,
  },

  card: {
    editionsInSmith: (count: string, n: number) => `${count} ${n === 1 ? 'edition' : 'editions'}`,
  },

  best: {
    title: 'Average cost',
    enable: 'Enable',
    leaveOff: 'Leave the other filters off.',
    noFilters: 'Leave all filters off.',
    pool: 'Pool',
    price: 'Per pull',
    decline: 'Decline',
    worstCase: '90% chance',
    onlyCard: (price: string, unit: string) => `It is the only card in the pool: it shows up on the first pull for ${price} ${unit}.`,
    note: (p: { pulls: string; declines: string; declineCount: number; decline: string; price: string; unit: string }) =>
      `Expect ${p.pulls} pulls on average, with ${p.declines} ${p.declineCount === 1 ? 'decline' : 'declines'} of ${p.decline} and one accept of ${p.price}. Keep at least ${p.price} ${p.unit} to pull.`,
  },

  breakdown: {
    title: 'Filter by filter',
    subtitle: 'How the expected cost changes if you flip one filter and keep the others.',
    unavailable: 'Unavailable',
    turnOn: 'Turn on',
    leaveOff: 'Leave off',
    anyEdition: 'Any edition',
    allColors: 'All colors',
    allRarities: 'All rarities',
    anyCost: 'Any cost',
    noEdition: 'No edition',
    runnerUp: (code: string) => `2nd best · ${code}`,
    ifOff: 'If turned off',
    ifOn: (value: string) => `If turned on · ${value}`,
  },

  editions: {
    title: 'Cost by edition',
    viewCombos: (n: string) => `View ${n} combinations`,
    onlyEdition: 'Edition only',
    noEdition: 'No edition filter',
    allCards: 'Pool with every card in the game',
    meta: (code: string, type: string, year: string, count: string) => `${code} · ${type} · ${year} · ${count} cards`,
    showLess: 'Show less',
    showAll: (n: string) => `See all ${n} options`,
  },

  combos: {
    title: 'All combinations',
    subtitle: (n: string) => `${n} possible combinations, from cheapest to most expensive.`,
    edition: 'Edition',
    color: 'Color',
    rarity: 'Rar.',
    cmc: 'CMC',
    pool: 'Pool',
    price: 'Price',
    expected: 'Expected cost',
    vsBest: 'vs best',
    showLess: 'Show less',
    showAll: (n: string) => `Show all ${n}`,
  },

  home: {
    eyebrow: 'Forge Adventure',
    title: 'Which card will',
    titleSecond: 'you',
    titleAccent: 'forge?',
    lead: 'Find the lowest-cost filters in the Spell Smith.',
    search: 'Search by card name',
    artBy: (name: string) => `Art by ${name}`,
    examples: 'Featured cards',
    random: 'Random card',
    guide: 'How it works',
    intro: 'The Spell Smith draws a random card on each pull. ForgeSmith compares every combination of edition, color, rarity and CMC to find which filters cost the least on average until you get your card.',
    viewStrategy: (name: string) => `See the best strategy for ${name}`,
    rules: [
      { title: 'Accepting costs 100%.', text: 'The full price of the pull, with whatever filters are on.' },
      { title: 'Declining costs 10%.', text: 'You pay the fee and can pull again, with the same filters or different ones.' },
      { title: 'Filters have a price.', text: 'Each one multiplies the cost of a pull, but shrinks the pool the card is drawn from.' },
    ],
  },

  footer: {
    formulaLabel: 'Expected cost',
    formula:
      ' = price + decline × (pool − 1). The card is drawn uniformly from the pool, so on average it takes as many pulls as there are cards in the pool. The 90% figure is the budget for at least a 90% chance of getting the card.',
    data: (p: { cards: string; editions: string; commit: string; date: string }) =>
      `${p.cards} cards and ${p.editions} editions from Forge (commit ${p.commit}), updated ${p.date}. Card images and symbols via Scryfall.`,
    language: 'Language',
  },
}

export type Messages = typeof en
