export const SEED_MEDIA = {
  heroVideo: { file: 'hero-house.mp4', alt: 'Walk around the Under One Roof coliving villa in Da Nang: facade, gate, entrance, garden and pool' },
  heroVideoPortrait: { file: 'hero-house-portrait.mp4', alt: 'Walk around the Under One Roof coliving villa in Da Nang, vertical version for phones' },
  heroPoster: { file: 'hero-house-poster.jpg', alt: 'Street view of the Under One Roof coliving villa in Da Nang, white facade with arched wooden balconies' },
  villaAerial: { file: 'villa-aerial.jpg', alt: 'Aerial view of the Under One Roof coliving villa in Da Nang, Vietnam' },
  poolSunset: { file: 'pool-sunset.jpg', alt: 'Private pool of the coliving villa in Da Nang at sunset' },
  entrance: { file: 'entrance.jpg', alt: 'Entrance of the Under One Roof coliving villa in Da Nang' },
  diningArch: { file: 'dining-arch.jpg', alt: 'Shared dining table under an arched window at the coliving villa in Da Nang' },
  poolNight: { file: 'pool-night.jpg', alt: 'Coliving villa pool in Da Nang lit up at night' },
  livingRoom: { file: 'living-room.jpg', alt: 'Shared living room of the coliving villa in Da Nang' },
  kitchen: { file: 'kitchen.jpg', alt: 'Shared kitchen for remote workers at Under One Roof coliving, Da Nang' },
  diningRoom: { file: 'dining-room.jpg', alt: 'Dining room where housemates share dinner at Under One Roof coliving, Da Nang' },
  gamesRoom: { file: 'games-room.jpg', alt: 'Games room with a pool table at the coliving villa in Da Nang' },
  rooftopTerrace: { file: 'rooftop-terrace.jpg', alt: 'Coliving villa rooftop in Da Nang at sunset' },
  gardenPatio: { file: 'garden-patio.jpg', alt: 'Garden patio with a hanging chair at the coliving villa in Da Nang' },
  villaStreet: { file: 'villa-street.jpg', alt: 'Under One Roof coliving villa on a sunny street in Da Nang' },
  roomWood: { file: 'room-101-1.jpg', alt: 'Room 101 at Under One Roof coliving villa, Da Nang, photo 1' },
  roomBathtub: { file: 'room-201-4.jpg', alt: 'Room 201 at Under One Roof coliving villa, Da Nang, photo 4' },
  roomTwin: { file: 'room-201-1.jpg', alt: 'Room 201 at Under One Roof coliving villa, Da Nang, photo 1' },
  marta: { file: 'marta.jpg', alt: 'Marta, community manager of Under One Roof coliving, in front of Hoi An lanterns', focalX: 55, focalY: 44 },
} as const

export type SeedMediaKey = keyof typeof SEED_MEDIA

export type SeedMediaEntry = { file: string; alt: string; focalX?: number; focalY?: number }

export const SEED_ROOMS = [
  { name: 'Room 101', tagline: 'Warm wood and garden views.', bed: 'Double bed', bathroom: 'Private bathroom', photos: 4, slug: '101' },
  { name: 'Room 102', tagline: 'Calm, bright and cosy.', bed: 'Double bed', bathroom: 'Private bathroom', photos: 4, slug: '102' },
  { name: 'Room 201', tagline: 'The biggest room, with a bathtub.', bed: 'Two beds', bathroom: 'Private bathroom with bathtub', photos: 4, slug: '201' },
  { name: 'Room 202', tagline: 'Soft pink and full of light.', bed: 'Double bed', bathroom: 'Private bathroom', photos: 3, slug: '202' },
  { name: 'Room 203', tagline: 'Big windows over the trees.', bed: 'Double bed', bathroom: 'Private bathroom', photos: 3, slug: '203' },
  { name: 'Rooftop room', tagline: 'Next to the rooftop cinema.', bed: 'Two beds', bathroom: 'Private bathroom', photos: 5, slug: 'rooftop' },
] as const
