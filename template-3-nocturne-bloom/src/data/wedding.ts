export const colors = {
    // Add new colors here

  midnightNavy: '#0B1026',
  deepPlum: '#2D1B3D',
  mauve: '#9B7B8F',
  champagneBlush: '#E8D5C4',
  ivory: '#F7F3EE',
  silverMist: '#C8C4CE',
  warmTaupe: '#A89888',
  glass: 'rgba(247, 243, 238, 0.06)',
  glassBorder: 'rgba(232, 213, 196, 0.18)',
  glow: 'rgba(232, 213, 196, 0.25)',
} as const;

export const couple = {
    // Add new couple details here

  partner1: {
    name: 'Elena',
    fullName: 'Elena Marlowe',
    role: 'Bride',
    image: '/images/bride.jpg',
    bio: 'A dreamer with ink-stained fingers and a heart that finds poetry in quiet mornings. Elena believes love is the softest rebellion against an ordinary life.',
  },
  partner2: {
    name: 'Julian',
    fullName: 'Julian Vale',
    role: 'Groom',
    image: '/images/groom.jpg',
    bio: 'An architect of moments, drawn to symmetry and the spaces between words. Julian fell for the way Elena turns silence into something luminous.',
  },
  monogram: 'E & J',
  heroImage: '/images/hero-couple.jpg',
  heroBg: '/images/hero-bg.jpg',
};

export const wedding = {
    // Add new wedding details here

  title: 'Nocturne Bloom',
  tagline: 'Under midnight skies, two souls bloom as one',
  date: '2026-09-19',
  dateDisplay: 'September 19, 2026',
  time: '5:00 PM',
  location: 'The Glass Pavilion',
  city: 'Napa Valley, California',
  hashtag: '#NocturneBloom',
  seo: {
    title: 'Elena & Julian | Nocturne Bloom Wedding Invitation',
    description:
      'You are invited to celebrate the marriage of Elena Marlowe & Julian Vale — a cinematic evening of love under midnight skies.',
    keywords: 'wedding invitation, luxury wedding, Elena Julian wedding, Nocturne Bloom',
  },
};

export const storyChapters = [
    // Add new story chapters here

  {
    id: 'met',
    title: 'The Meeting',
    subtitle: 'Chapter I',
    body: 'It began at a gallery opening — champagne light on dark walls, a shared glance across a room that suddenly felt smaller. One conversation stretched into dawn, and neither of them looked back.',
    image: '/images/gallery-1.jpg',
  },
  {
    id: 'fell',
    title: 'The Fall',
    subtitle: 'Chapter II',
    body: 'Love arrived not as thunder, but as a slow bloom — handwritten notes left on nightstands, Sunday markets, and the quiet certainty that home had found a name.',
    image: '/images/gallery-2.jpg',
  },
  {
    id: 'promised',
    title: 'The Promise',
    subtitle: 'Chapter III',
    body: 'Under a silver-mist sky, with trembling hands and unwavering hearts, a question was asked and answered. The night itself seemed to hold its breath.',
    image: '/images/gallery-4.jpg',
  },
];

export const events = [
    // Add new events here

  {
    id: 'ceremony',
    title: 'Ceremony',
    time: '5:00 PM',
    location: 'The Glass Pavilion',
    description: 'Join us as we exchange vows beneath a canopy of light and stars.',
    attire: 'Black Tie Optional',
  },
  {
    id: 'cocktail',
    title: 'Cocktail Hour',
    time: '6:00 PM',
    location: 'Terrace Gardens',
    description: 'Champagne, conversation, and the soft glow of dusk settling in.',
    attire: 'Cocktail Attire',
  },
  {
    id: 'reception',
    title: 'Reception',
    time: '7:30 PM',
    location: 'Grand Hall',
    description: 'Dinner, dancing, and a night written in music and laughter.',
    attire: 'Evening Formal',
  },
  {
    id: 'afterparty',
    title: 'After Party',
    time: '11:00 PM',
    location: 'The Lounge',
    description: 'For those who wish the night would never end — we hear you.',
    attire: 'Come as you are',
  },
];

export const timeline = [
    // Add new timeline items here

  { time: '4:30 PM', title: 'Guest Arrival', description: 'Welcome drinks on the terrace' },
  { time: '5:00 PM', title: 'Ceremony Begins', description: 'Seating & vows' },
  { time: '6:00 PM', title: 'Cocktails & Canapés', description: 'Garden mingling' },
  { time: '7:30 PM', title: 'Dinner Service', description: 'A curated tasting menu' },
  { time: '9:00 PM', title: 'First Dance', description: 'Open the floor with us' },
  { time: '11:00 PM', title: 'After Party', description: 'Late-night celebration' },
];

export const venue = {
    // Add new venue details here

  name: 'The Glass Pavilion',
  address: '1280 Estate Ridge Road, Napa Valley, CA 94574',
  description:
    'A modern sanctuary of glass and light, suspended between vineyard horizons and an endless sky. The Glass Pavilion is where architecture becomes emotion — transparent walls, warm ambient glow, and a setting designed for cinematic romance.',
  image: '/images/venue.jpg',
  mapUrl: 'https://maps.google.com',
  amenities: ['Valet Parking', 'Accessibility', 'Climate Controlled', 'Outdoor Terrace'],
};

export const gallery = [
    // Add new gallery images here

  { src: '/images/gallery-1.jpg', alt: 'Elena and Julian in quiet embrace', span: 'wide' as const },
  { src: '/images/gallery-2.jpg', alt: 'Intertwined hands with wedding ring', span: 'square' as const },
  { src: '/images/gallery-3.jpg', alt: 'Luxury reception table setting', span: 'tall' as const },
  { src: '/images/gallery-4.jpg', alt: 'Couple dancing silhouette', span: 'wide' as const },
  { src: '/images/gallery-5.jpg', alt: 'Invitation with wax seal', span: 'square' as const },
  { src: '/images/gallery-6.jpg', alt: 'Evening terrace with lights', span: 'wide' as const },
  { src: '/images/hero-couple.jpg', alt: 'Portrait of the couple', span: 'tall' as const },
  { src: '/images/venue.jpg', alt: 'The Glass Pavilion at twilight', span: 'wide' as const },
];

export const gifts = [
    // Add new gift registry options here

  {
    title: 'Honeymoon Fund',
    description: 'Help us chase horizons from Santorini to Kyoto.',
    link: '#',
    icon: 'plane' as const,
  },
  {
    title: 'Home Registry',
    description: 'Pieces for the life we are building together.',
    link: '#',
    icon: 'home' as const,
  },
  {
    title: 'Charitable Giving',
    description: 'A donation in our honor to causes we hold dear.',
    link: '#',
    icon: 'heart' as const,
  },
];

export const faqs = [
    // Add new FAQs here

  {
    question: 'What is the dress code?',
    answer:
      'We invite you to dress in black-tie optional attire — think midnight tones, soft metallics, and anything that makes you feel luminous.',
  },
  {
    question: 'Are children welcome?',
    answer:
      'While we adore your little ones, this celebration is reserved for adults so that everyone may fully immerse in the evening.',
  },
  {
    question: 'Is there parking available?',
    answer:
      'Complimentary valet parking will be provided at The Glass Pavilion for all guests.',
  },
  {
    question: 'Can I bring a plus-one?',
    answer:
      'Please refer to your invitation — if a guest is included, their name will appear on your RSVP card.',
  },
  {
    question: 'What if I have dietary restrictions?',
    answer:
      'Kindly note any dietary needs in your RSVP. Our chefs are prepared to accommodate with grace.',
  },
];

export const contact = {
    // Add new contact details here

  email: 'hello@nocturnebloom.love',
  phone: '+1 (707) 555-0192',
  coordinator: 'Aria Chen · Wedding Concierge',
};

export const rsvpSettings = {
    // Add new RSVP settings here

  deadline: 'August 1, 2026',
  maxGuests: 2,
  mealOptions: ['Seared Salmon', 'Herb Chicken', 'Truffle Risotto (V)', 'Seasonal Tasting (VG)'],
  attendanceOptions: ['Joyfully Accept', 'Regretfully Decline'] as const,
};

export const navLinks = [
    // Add new navigation links here

  { href: '#story', label: 'Story' },
  { href: '#couple', label: 'Couple' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#events', label: 'Events' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
  { href: '#faq', label: 'FAQ' },
];

export const guestbookMessages = [
    // Add new guestbook messages here

  {
    name: 'Sophia R.',
    message: 'Your love story is pure cinema. Cannot wait to celebrate under the stars with you both.',
    date: '2026-03-12',
  },
  {
    name: 'Marcus & Lena',
    message: 'From the first toast to the last dance — we will be there, hearts full.',
    date: '2026-03-18',
  },
  {
    name: 'The Okafors',
    message: 'Elena & Julian, you two are magic. September cannot come soon enough.',
    date: '2026-04-02',
  },
];
