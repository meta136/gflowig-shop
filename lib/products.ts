export interface Product {
  id:          string
  name:        string
  slug:        string
  price:       number
  badge?:      string
  category:    string
  description: string
  features:    string[]
  colors:      { name: string; hex: string }[]
  imageSeed:   string
  imageAlt:    string
  isNew?:      boolean
  isBestseller?: boolean
}

export const products: Product[] = [
  {
    id:          'flow-classic',
    name:        'Flow Classic',
    slug:        'flow-classic',
    price:       24.90,
    badge:       'Bestseller',
    category:    'Everyday & Sport',
    description: 'Der vielseitige Begleiter für Alltag und Sport. Das Flow Classic kombiniert das bewährte Hair-Flow-System mit einem dezenten, minimalistischen Look.',
    features:    ['Integriertes Haargummi', 'Rutschfester Innensaum', 'Maschinenwaschbar', 'One-Size-fits-all'],
    colors:      [
      { name: 'Sandbeige', hex: '#D4C4A0' },
      { name: 'Salbeigrün', hex: '#7A9E7A' },
      { name: 'Schieferblau', hex: '#3D5A6E' },
    ],
    imageSeed:   'yoga-ponytail',
    imageAlt:    'Flow Classic Stirnband – Yoga Ponytail Look',
    isBestseller: true,
  },
  {
    id:          'night-runner-pro',
    name:        'Night Runner Pro',
    slug:        'night-runner-pro',
    price:       29.90,
    badge:       'Neu',
    category:    'Trail & Outdoor',
    description: 'Entworfen für Trailrunner und Bergsteiger. Der Night Runner Pro bietet maximalen Halt für deine Stirnlampe und eine zweite Lage für kühle Nächte.',
    features:    ['Stirnlampen-Slot (bis 38mm)', 'Doppellagig isolierend', 'Reflektierender Sicherheitsstreifen', 'Schweißableitendes Material'],
    colors:      [
      { name: 'Midnight Blue', hex: '#1E3A4C' },
      { name: 'Schieferblau', hex: '#3D5A6E' },
    ],
    imageSeed:   'night-trailrunning',
    imageAlt:    'Night Runner Pro – Nacht-Trailrunning mit Stirnlampe',
    isNew:       true,
  },
  {
    id:          'zen-yoga-band',
    name:        'Zen Yoga Band',
    slug:        'zen-yoga-band',
    price:       24.90,
    category:    'Yoga & Wellness',
    description: 'Hauchzart, weich und absolut druckfrei. Das Zen Yoga Band wurde für die intensivsten Yogapositionen entwickelt – kein Verrutschen, auch kopfüber.',
    features:    ['Ultra-weicher Bambus-Jersey', 'Druckpunktfreier Sitz', 'Integriertes Haargummi', 'Nachhaltige Materialien'],
    colors:      [
      { name: 'Naturweiß', hex: '#FAFAF8' },
      { name: 'Salbeigrün', hex: '#7A9E7A' },
      { name: 'Rosé Sand', hex: '#E8C8B8' },
    ],
    imageSeed:   'nature-lifestyle',
    imageAlt:    'Zen Yoga Band – Nature Lifestyle',
  },
]
