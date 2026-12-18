const placeholderImage = `data:image/svg+xml,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
    <rect width="240" height="240" fill="#efe7d6"/>
    <circle cx="170" cy="68" r="34" fill="#dfab76"/>
    <path d="M75 186c0-40 12-61 45-61s45 21 45 61v14H75z" fill="#b86f4d"/>
    <path d="M120 125V95m0 12c-20-23-33-19-34-2 14 11 25 12 34 8zm0-9c18-21 32-17 33-1-12 10-23 11-33 7z" fill="#77876c"/>
  </svg>
`)}`;

export const fallbackProducts = [
  {
    id: 'offline-1',
    title: 'The Everyday Carry Tote',
    price: 28,
    description: 'A practical, thoughtfully made tote for all the little things you carry through the day.',
    category: 'everyday essentials',
    image: placeholderImage,
    rating: { rate: 4.8, count: 36 },
  },
  {
    id: 'offline-2',
    title: 'Sunday Ceramic Vase',
    price: 34,
    description: 'A warm, sculptural ceramic vase that makes a lovely home for a few favourite stems.',
    category: 'home & living',
    image: placeholderImage,
    rating: { rate: 4.7, count: 24 },
  },
  {
    id: 'offline-3',
    title: 'Soft Knit Beanie',
    price: 22,
    description: 'An easy-to-wear knit beanie made for cool mornings and long walks.',
    category: 'clothing',
    image: placeholderImage,
    rating: { rate: 4.6, count: 18 },
  },
  {
    id: 'offline-4',
    title: 'Little Moments Notebook',
    price: 16,
    description: 'A simple, well-made notebook for lists, plans, sketches, and all the ideas in between.',
    category: 'stationery',
    image: placeholderImage,
    rating: { rate: 4.9, count: 42 },
  },
];
