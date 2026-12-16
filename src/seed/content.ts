import type {
  About,
  Area,
  Closing,
  CommunityManager,
  Faq,
  Hero,
  Included,
  SiteSetting,
  Villa,
  Week,
  WhyDaNang,
} from '@/payload-types'

import type { SeedMediaKey } from './media'

type MediaIds = Record<SeedMediaKey, number>

type SeedData<T> = Omit<T, 'id' | 'createdAt' | 'updatedAt'>

export type LandingSeed = {
  hero: SeedData<Hero>
  about: SeedData<About>
  included: SeedData<Included>
  villa: SeedData<Villa>
  week: SeedData<Week>
  'community-manager': SeedData<CommunityManager>
  'why-da-nang': SeedData<WhyDaNang>
  area: SeedData<Area>
  closing: SeedData<Closing>
  'site-settings': SeedData<SiteSetting>
}

export function landingGlobals(media: MediaIds): LandingSeed {
  return {
    hero: {
      title: 'Find your people,',
      titleSecondLine: 'under one roof.',
      subtitle:
        'A one-month pop-up home in Da Nang for remote workers who love to move. Your community is waiting!',
      video: media.heroVideo,
      videoPortrait: media.heroVideoPortrait,
      poster: media.heroPoster,
      primaryCta: 'Save your spot',
      secondaryCta: 'See the villa',
    },
    about: {
      heading: { title: 'What is *Under One Roof*?', lead: 'Coliving in Da Nang, made simple.' },
      chapters: [
        {
          text: "Coliving means sharing a home with other remote workers and digital nomads: you have your own room, and you share the kitchen, the rooftop and everyday life. You arrive in a new city and you're not starting from zero. There's always someone to grab a coffee with, explore the city with or just chat with after work.",
        },
        {
          text: "Under One Roof is a coliving pop-up: a home that exists for just one month. From 15 February to 15 March 2027, we're opening a villa in Da Nang, Vietnam, for only 7 people. One house, one month, one small community.",
        },
      ],
      photos: [media.villaAerial, media.poolSunset, media.entrance],
      benefitsTitle: 'Why a pop-up coliving?',
      benefits: [
        { title: 'Small group', text: 'Seven people, so you actually get to know everyone.' },
        { title: 'No long commitment', text: 'One month in Da Nang, then keep travelling.' },
        { title: 'Ready when you arrive', text: 'Room, fast wifi, breakfast and people: all set.' },
        {
          title: 'Someone on your side',
          text: 'A community manager lives in the house to help you settle in.',
        },
        {
          title: 'Better than a hostel, more social than an Airbnb',
          text: 'Your own space, with a community next door.',
        },
      ],
    },
    included: {
      heading: {
        title: "What's included",
        lead: 'Everything you need for a month of coliving in Da Nang, in one price.',
      },
      photo: media.diningArch,
      items: [
        {
          title: 'Your room for one month',
          text: 'Private or shared, in a villa in Da Nang.',
          photo: media.roomWood,
        },
        {
          title: 'Bills included',
          text: 'Electricity and water, no surprises.',
          photo: media.roomBathtub,
        },
        {
          title: 'Wifi',
          text: 'Ready for calls, deadlines and deep work.',
          photo: media.diningArch,
        },
        {
          title: 'Cold breakfast',
          text: 'Every morning, ready when you wake up.',
          photo: media.kitchen,
        },
        {
          title: 'Weekly cleaning',
          text: 'House cleaning plus fresh sheets and towels once a week.',
          photo: media.roomTwin,
        },
        {
          title: 'A welcome dinner',
          text: 'The best way to meet your housemates on day one.',
          photo: media.rooftopTerrace,
        },
        {
          title: 'Your community manager',
          text: 'Living in the house to sort out anything you need, answer your questions and create shared experiences.',
          photo: media.marta,
        },
      ],
      footnote: 'Not included: flights, visa, travel insurance and paid activities.',
    },
    villa: {
      heading: {
        eyebrow: 'The villa',
        title: 'The house we will *share*.',
        intro:
          'Arches, wood and light, a private pool, a games room and a rooftop made for sunsets.',
      },
      spaces: [
        { title: 'The pool', photo: media.poolNight },
        { title: 'The living room', photo: media.livingRoom },
        { title: 'The kitchen', photo: media.kitchen },
        { title: 'The dining room', photo: media.diningRoom },
        { title: 'The games room', photo: media.gamesRoom },
        { title: 'The rooftop', photo: media.rooftopTerrace },
        { title: 'The patio', photo: media.gardenPatio },
      ],
      roomsTitle: 'Pick your room',
      joinTitle: 'How to join',
      joinSteps: [
        { title: 'Say hi', text: 'Send us a message on WhatsApp.' },
        { title: 'Quick call', text: 'We have a quick call to get to know each other.' },
        { title: 'Save your spot', text: 'Hold your room with a €200 deposit.' },
        { title: 'Pack your bags', text: "We'll send you the address and directions." },
      ],
    },
    week: {
      heading: {
        title: 'A week at Under One Roof',
        lead: 'Remote work in Da Nang, with a community around you.',
        intro:
          "Every week is shaped by the people in the house: your interests, your plans and your work schedule. Here's how a typical week could look:",
      },
      events: [
        {
          title: 'Family meeting',
          text: 'We plan the week together and share ideas for activities.',
          startDay: 'mon',
          span: 1,
          tone: 'navy',
        },
        {
          title: 'Local lunch',
          text: "Lunch together at one of Da Nang's best local spots.",
          startDay: 'tue',
          span: 1,
          tone: 'terracotta',
        },
        {
          title: 'Family dinner',
          text: 'We cook and eat together at home.',
          startDay: 'thu',
          span: 1,
          tone: 'terracotta',
        },
        {
          title: 'Weekend trips',
          text: 'Day trips and getaways around Da Nang and Hoi An.',
          startDay: 'sat',
          span: 2,
          tone: 'arena',
        },
        {
          title: 'Movie night',
          text: 'Snacks, a good film and the sofa, together.',
          when: 'Once a week',
          startDay: 'wed',
          span: 3,
          tone: 'navy-soft',
        },
        {
          title: 'Get moving',
          text: 'Join pickleball, beach volley or padel games.',
          when: 'Any day',
          startDay: 'mon',
          span: 5,
          tone: 'gold',
        },
      ],
      afterTitle: 'Nothing is mandatory.',
      afterText: "Join what you like, skip what you don't.",
      photos: [
        {
          photo: media.rooftopTerrace,
          time: 'Thursday, 19:30',
          caption: 'Family dinner on the rooftop.',
        },
        {
          photo: media.livingRoom,
          time: 'Movie night',
          caption: 'Snacks, a good film and the sofa.',
        },
        { photo: media.gamesRoom, time: 'Any evening', caption: 'One more game before bed.' },
      ],
    },
    'community-manager': {
      heading: { title: 'Meet your *community manager*' },
      name: 'Marta',
      role: 'Community manager',
      photo: media.marta,
      bio: [
        "Hi, I'm Marta 👋",
        "I'm from Spain, and I've been living a nomadic life for about 10 years: always slow travel, never rushing. For the last two years, Southeast Asia has been home.",
        "Somewhere along the way, I discovered what changed everything for me: community. The people who were there in the good moments, and in the not-so-good ones too. Finding my people made every place feel like home, and that's exactly what I want to create for you in Da Nang.",
        "By trade, I'm a project manager. But I wanted a real change, so I became community manager at Alt Ping River coliving in Chiang Mai. I loved it so much that I decided to build my own: Under One Roof.",
        "You'll usually find me cooking for too many people, playing pickleball, hunting for good food or in a long conversation that somehow lasts until midnight. I'm a big fan of the kind of laughs that leave you out of breath.",
        "I'll be living in the house with you, ready to help with anything: visas, motorbikes, the best local spots or just a chat.",
      ].join('\n\n'),
      signOff: 'See you under one roof!',
      cta: 'Say hi on WhatsApp',
    },
    'why-da-nang': {
      heading: {
        eyebrow: 'Why Da Nang',
        title: 'The perfect city for *remote work* in Vietnam.',
        intro:
          "Our community manager, Marta, has lived in Da Nang for more than six months, so you'll arrive with insider tips: the hidden cafés, the best bánh mì, the quietest beaches and the best sunset spots.",
      },
      reasons: [
        {
          title: 'Beach life, every day',
          text: 'My Khe Beach is minutes away. Swim before work or watch the sunset after.',
        },
        {
          title: "A city that's kind to your budget",
          text: 'Good food, great coffee and easy transport, without overthinking every expense.',
        },
        {
          title: 'Built for remote work',
          text: 'Fast internet, laptop-friendly cafés and a growing community of digital nomads.',
        },
        {
          title: "Food you'll miss forever",
          text: "Mì Quảng, bánh xèo, fresh seafood and a coffee culture you'll get hooked on.",
        },
        {
          title: 'Nature on your doorstep',
          text: 'The Son Tra Peninsula, the Marble Mountains and the Hai Van Pass are all close by.',
        },
        {
          title: 'Hoi An, 30 minutes away',
          text: 'Lanterns, the old town and rice fields for the perfect weekend escape.',
        },
        {
          title: 'Great time to come',
          text: 'February and March bring warm days and the start of the dry season.',
        },
        {
          title: 'Easy to reach',
          text: 'An international airport close to the city, with flights across Asia.',
        },
      ],
    },
    area: {
      heading: {
        eyebrow: 'The area',
        title: 'Where you will *live*.',
        intro: 'The exact address is shared once you book.',
      },
      mapLatitude: 16.024,
      mapLongitude: 108.2448,
      mapRadius: 400,
      places: [
        { name: 'My Khe Beach', note: 'Swims, surf and sunrise' },
        { name: 'Han Market', note: 'Local food and souvenirs' },
        { name: 'Dragon Bridge', note: 'Fire show on weekend nights' },
        { name: 'Son Tra Peninsula', note: 'Jungle roads and viewpoints' },
        { name: 'Marble Mountains', note: 'Caves, temples and views' },
        { name: 'Hoi An Ancient Town', note: 'Lanterns and tailors' },
      ],
    },
    closing: {
      faqTitle: 'Good to know',
      heading: {
        eyebrow: 'Only 7 spots',
        title: 'Your room *is waiting*.',
        intro: 'Send us a message and save your spot before the house fills up.',
      },
      photo: media.villaStreet,
    },
    'site-settings': {
      instagramHandle: 'under1roof.coliving',
      whatsappMessage: "Hi Marta! I'd love to join Under One Roof.",
      startDate: '2027-02-15T00:00:00.000Z',
      endDate: '2027-03-15T00:00:00.000Z',
      places: 7,
      currency: 'EUR',
      seo: {
        title: 'Under One Roof · Coliving pop-up in Da Nang',
        description:
          'A one-month coliving pop-up in Da Nang, Vietnam, for remote workers and digital nomads. 15 Feb to 15 Mar 2027, only 7 spots.',
        image: media.villaAerial,
      },
    },
  }
}

export const SEED_FAQS: SeedData<Faq>[] = [
  {
    question: 'Do I need a visa for Vietnam?',
    answer:
      "It depends on your passport. Many European nationalities, including Spain, the UK, Germany, France and Italy, can stay up to 45 days without a visa, which covers our full month. Everyone else can apply online for an e-visa of up to 90 days before travelling. Not sure? Message us and we'll help you check.",
  },
  {
    question: 'Can I come for less than a month?',
    answer:
      'Under One Roof is a one-month experience, so we only offer full stays from 15 February to 15 March.',
  },
  {
    question: 'How do I book my spot?',
    answer:
      "Send us a message on WhatsApp. We'll have a quick call to get to know each other, and then you can save your spot with a €200 deposit.",
  },
  {
    question: 'What happens if I cancel?',
    answer: 'The €200 deposit is non-refundable, as it holds your room for you.',
  },
  {
    question: "What's the shared room like?",
    answer:
      "It's a room for two people, each with their own bed. It's a great option if you want to save a bit and don't mind sharing.",
  },
  {
    question: 'Is the internet fast enough for work?',
    answer:
      'Yes. The house has fast wifi, and there are spaces to work at home. Da Nang also has lots of laptop-friendly cafés and coworkings.',
  },
  {
    question: 'How do I get from the airport?',
    answer:
      "Da Nang airport is close to the city, and a Grab (the local Uber) is the easiest way to get to the house. We'll send you the address and directions after booking.",
  },
  {
    question: 'Do I need a motorbike?',
    answer:
      'No, but it helps. Grab is cheap and easy. If you want to rent a motorbike, Marta will tell you where and how.',
  },
  {
    question: 'Is the Thursday family dinner included?',
    answer:
      'The welcome dinner is included. On Thursdays, we cook together at home and share the cost of the groceries.',
  },
  {
    question: 'How often is the house cleaned?',
    answer:
      'The house is professionally cleaned once a week. In between, we all keep the shared spaces tidy, just like any home.',
  },
  {
    question: 'Can I come with my partner?',
    answer: 'Yes. The shared room works well for couples. Message us to check availability.',
  },
  {
    question: "What's the weather like in February and March?",
    answer:
      'Warm and pleasant, at the start of the dry season. Pack light clothes, plus a light jacket for the evenings.',
  },
  {
    question: 'What are the activities, and do I have to join?',
    answer:
      'Nothing is mandatory. You can join pickleball, padel or beach volley, the weekly family meeting, movie night and weekend trips, or skip them if you need to focus on work.',
  },
  {
    question: 'How do I pay?',
    answer:
      "You can pay by Wise or bank transfer. We'll send you all the details on WhatsApp once your spot is confirmed.",
  },
]
