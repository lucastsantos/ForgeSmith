import angel from '../assets/baneslayer-angel.jpg'
import garruk from '../assets/garruk-wildspeaker.jpg'
import jace from '../assets/jace.jpg'
import sheoldred from '../assets/sheoldred.jpg'
import dragon from '../assets/terror-of-the-peaks.jpg'

// Use specific printings so a reprint never changes the composition or the artist credit.
export const cover = {
  name: 'Terror of the Peaks',
  artist: 'Andrey Kuzinskiy',
  art: dragon,
  scan: 'https://cards.scryfall.io/normal/front/4/3/432ecd5f-966f-4403-a973-51e175a524a0.jpg?1783930684',
}

export const featured = [
  {
    name: 'Jace, the Mind Sculptor',
    artist: 'Jason Chan',
    art: jace,
    scan: 'https://cards.scryfall.io/normal/front/c/8/c8817585-0d32-4d56-9142-0d29512e86a9.jpg?1783930196',
  },
  {
    name: 'Baneslayer Angel',
    artist: 'Greg Staples',
    art: angel,
    scan: 'https://cards.scryfall.io/normal/front/f/f/ff70c4ff-a241-4333-bd8f-9f0ed5a0333b.jpg?1783941837',
  },
  {
    name: 'Sheoldred, the Apocalypse',
    artist: 'Chris Rahn',
    art: sheoldred,
    scan: 'https://cards.scryfall.io/normal/front/d/6/d67be074-cdd4-41d9-ac89-0a0456c4e4b2.jpg?1783921327',
  },
  {
    name: 'Garruk Wildspeaker',
    artist: 'Aleksi Briclot',
    art: garruk,
    scan: 'https://cards.scryfall.io/normal/front/0/1/0135ada3-e5ae-4382-a717-872839bf1d5a.jpg?1783941798',
  },
]

const illustrations = [cover, ...featured]
export const illustration = (name: string) => illustrations.find((item) => item.name === name)

// For other cards the background and the scan share one request to Scryfall.
export const cardImageUrl = (name: string) =>
  illustration(name)?.scan ?? `https://api.scryfall.com/cards/named?exact=${encodeURIComponent(name)}&format=image&version=normal`
