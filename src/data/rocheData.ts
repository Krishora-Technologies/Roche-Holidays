export interface ServiceItem {
  id: string;
  number: string;
  glyph: string;
  title: string;
  description: string;
  tag: string;
}

export interface DestinationRegion {
  id: string;
  number: string;
  region: string;
  displayWord: string;
  countries: string[];
  headline: string;
  description: string;
  image: string;
  coordinates: string;
  aspect: 'tall' | 'wide' | 'square';
}

export const ROCHE_CONTACT = {
  brand: 'Roche Holidays',
  email: 'info@rocheholidays.com',
  phones: ['+91 91670 65151', '+91 91670 64151', '+91 91670 65000'],
  primaryPhone: '+91 91670 65151',
  addressLine1: '28, Ground Floor, Bhandup Ind. Estate, Pannalal Compound,',
  addressLine2: 'L.B.S. Marg, Bhandup (West), Mumbai - 400708',
  city: 'Mumbai, Maharashtra, India',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'luxury-holidays',
    number: '01',
    glyph: '✦',
    title: 'Luxury Holidays',
    description:
      'Bespoke luxury escapes crafted around your preferences, with exceptional stays, experiences and personalised service.',
    tag: 'Signature',
  },
  {
    id: 'customised-holidays',
    number: '02',
    glyph: '◇',
    title: 'Customised Holidays',
    description:
      'Tailor-made itineraries designed around your travel style, interests, pace and expectations.',
    tag: 'Bespoke',
  },
  {
    id: 'honeymoon-couple',
    number: '03',
    glyph: '♡',
    title: 'Honeymoon & Couple Holidays',
    description:
      'Romantic journeys thoughtfully planned with intimate stays, memorable experiences and moments made for two.',
    tag: 'Intimate',
  },
  {
    id: 'family-holidays',
    number: '04',
    glyph: '♧',
    title: 'Family Holidays',
    description:
      'Comfortable and enjoyable family journeys with carefully selected stays, activities and experiences for everyone.',
    tag: 'Generational',
  },
  {
    id: 'flights-hotels',
    number: '05',
    glyph: '✈',
    title: 'Flights & Hotels',
    description:
      'From flights to carefully selected accommodation, we coordinate the essential elements of your journey.',
    tag: 'Seamless',
  },
  {
    id: 'visa-assistance',
    number: '06',
    glyph: '◎',
    title: 'Visa Assistance',
    description:
      'Guidance and assistance with visa requirements to help make your international travel planning smoother.',
    tag: 'Concierge',
  },
  {
    id: 'private-bespoke',
    number: '07',
    glyph: '◌',
    title: 'Private & Bespoke Travel',
    description:
      'Private journeys created around your interests, preferred pace and the kind of experience you want to have.',
    tag: 'Private',
  },
  {
    id: 'international-holidays',
    number: '08',
    glyph: '✧',
    title: 'International Holidays',
    description:
      'Discover handpicked destinations across Europe, Asia, Africa, the Middle East, Australia and beyond.',
    tag: 'Global',
  },
  {
    id: 'personalised-planning',
    number: '09',
    glyph: '∞',
    title: 'Personalised Travel Planning',
    description:
      'One-to-one travel planning where every detail is considered to create a journey that feels uniquely yours.',
    tag: '1-on-1',
  },
];

export const DESTINATIONS: DestinationRegion[] = [
  {
    id: 'europe',
    number: '01',
    region: 'Europe',
    displayWord: 'EUROPE',
    countries: ['Italy', 'Switzerland', 'France', 'Greece', 'Spain'],
    headline: 'Alpine Horizons & Mediterranean Light',
    description:
      'From iconic cities and Alpine landscapes to romantic Mediterranean escapes, experience Europe at your own pace.',
    image: '/images/hero-mediterranean.jpg',
    coordinates: '45.8326° N, 6.8652° E',
    aspect: 'tall',
  },
  {
    id: 'asia',
    number: '02',
    region: 'Asia',
    displayWord: 'ASIA',
    countries: ['Thailand', 'Singapore', 'Bali', 'Malaysia', 'Vietnam', 'Hong Kong', 'Macau', 'Sri Lanka'],
    headline: 'Emerald Sanctuaries & Living Heritage',
    description:
      'A blend of vibrant cities, tropical escapes, rich cultures and unforgettable experiences across Southeast and East Asia.',
    image: '/images/dest-island.jpg',
    coordinates: '8.4095° S, 115.1889° E',
    aspect: 'wide',
  },
  {
    id: 'middle-east',
    number: '03',
    region: 'Middle East',
    displayWord: 'DUBAI',
    countries: ['UAE', 'Turkey'],
    headline: 'Desert Dunes & Bosphorus Twilight',
    description:
      'Discover sophisticated city escapes, desert experiences and exceptional hospitality where East meets West.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    coordinates: '25.2048° N, 55.2708° E',
    aspect: 'square',
  },
  {
    id: 'africa-islands',
    number: '04',
    region: 'Africa & Island Escapes',
    displayWord: 'AFRICA',
    countries: ['South Africa', 'Mauritius'],
    headline: 'Wild Savannas & Coral Lagoons',
    description:
      'From extraordinary landscapes and wildlife to pristine beaches and secluded resort escapes.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85',
    coordinates: '20.3484° S, 57.5522° E',
    aspect: 'tall',
  },
  {
    id: 'australia-nz',
    number: '05',
    region: 'Australia & New Zealand',
    displayWord: 'OCEANIA',
    countries: ['Australia', 'New Zealand'],
    headline: 'Fjords, Reefs & Southern Skies',
    description:
      'Dramatic landscapes, vibrant cities and extraordinary experiences across two unforgettable countries.',
    image: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=85',
    coordinates: '45.0312° S, 168.6626° E',
    aspect: 'wide',
  },
  {
    id: 'central-asia',
    number: '06',
    region: 'Central Asia & Caucasus',
    displayWord: 'CAUCASUS',
    countries: ['Azerbaijan', 'Georgia', 'Uzbekistan', 'Tajikistan'],
    headline: 'Silk Road Citadels & Mountain Passes',
    description:
      'Journey through fascinating cultures, ancient cities, dramatic landscapes and emerging destinations.',
    image: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1200&q=85',
    coordinates: '41.7151° N, 44.8271° E',
    aspect: 'square',
  },
  {
    id: 'north-america',
    number: '07',
    region: 'North America',
    displayWord: 'AMERICA',
    countries: ['United States of America'],
    headline: 'Coastal Highways & Iconic Skylines',
    description:
      'From iconic cities and scenic road trips to unforgettable experiences across the United States.',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=85',
    coordinates: '37.7749° N, 122.4194° W',
    aspect: 'wide',
  },
];

export const PILLARS = [
  { step: '01', verb: 'We Listen', detail: 'Every itinerary begins with an unhurried conversation about how you want to feel.' },
  { step: '02', verb: 'We Understand', detail: 'Your pace, your rituals, your curiosity—mapped into a personal travel signature.' },
  { step: '03', verb: 'We Curate', detail: 'Handpicked stays, private access, and seamless logistics across seven continents.' },
  { step: '04', verb: 'We Refine', detail: 'Concierge-grade precision shaped by an American Express service foundation.' },
];
