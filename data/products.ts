export interface ProductFeature {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: 'apple' | 'gold' | 'ivory';
}

export interface ProductStat {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  note: string;
}

export interface StoryBlock {
  id: string;
  chapter: string;
  progressCenter: number;
  range: [number, number];
  align: 'left' | 'right' | 'center';
  eyebrow: string;
  title: string;
  subtitle: string;
  body: string;
}

export interface DetailsSection {
  eyebrow: string;
  heading: string;
  title: string;
  subtitle: string;
  specs: {
    label: string;
    value: string;
    detail: string;
  }[];
  tastingNotes: {
    stage: string;
    profile: string;
    description: string;
  }[];
}

export interface FreshnessSection {
  eyebrow: string;
  heading: string;
  title: string;
  subtitle: string;
  narrative: string;
  pillars: {
    index: string;
    title: string;
    description: string;
  }[];
  sensoryMetrics: {
    name: string;
    score: number;
    caption: string;
  }[];
}

export interface ProductEdition {
  id: string;
  name: string;
  subtitle: string;
  bottlesCount: number;
  volumeLabel: string;
  priceNumeric: number;
  priceFormatted: string;
  badge?: string;
}

export interface BuyNowSection {
  eyebrow: string;
  heading: string;
  subtitle: string;
  configurationNote: string;
  editions: ProductEdition[];
  highlights: string[];
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: string;
  priceNumeric: number;
  description: string;
  folderPath: string;
  totalFrames: number;
  themeColor: string;
  gradient: string;
  features: ProductFeature[];
  stats: ProductStat[];
  storySections: StoryBlock[];
  detailsSection: DetailsSection;
  freshnessSection: FreshnessSection;
  buyNowSection: BuyNowSection;
}

export const VERDE_PRODUCT: Product = {
  id: 'apple-juice',
  name: 'VERDÉ Apple Juice',
  tagline: 'Pure. Fresh. Naturally Exceptional.',
  price: 'RM 12.90',
  priceNumeric: 12.9,
  description:
    'A luminous expression of crisp orchard harvests, gently crafted and presented in sculpted emerald glass to celebrate radiant golden-green clarity, chilled condensation, and modern luxury in every pour.',
  folderPath: '/images/verde',
  totalFrames: 120,
  themeColor: '#78B957',
  gradient: 'linear-gradient(135deg, #0B2419 0%, #123D2B 50%, #78B957 100%)',
  features: [
    {
      id: 'orchard-selection',
      eyebrow: '01 / Orchard Character',
      title: 'Crisp Green Apple Selection',
      description:
        'Selected for bright aromatic lift, jewel-like golden-green clarity, and a balanced orchard crispness.',
      accent: 'apple',
    },
    {
      id: 'sensory-craft',
      eyebrow: '02 / Liquid Clarity',
      title: 'Refined Golden-Green Nectar',
      description:
        'Handled with precision to showcase translucent emerald-gold brilliance and an effortlessly clean, refreshing finish.',
      accent: 'gold',
    },
    {
      id: 'glass-vessel',
      eyebrow: '03 / The Flacon',
      title: 'Sculpted Glass Silhouette',
      description:
        'Heavy-base architectural glass crafted for table presence, glistening condensation, and chilled serving elegance.',
      accent: 'ivory',
    },
  ],
  stats: [
    {
      id: 'chill-temp',
      value: 4,
      suffix: '°C',
      label: 'Ideal Serve Chill',
      note: 'Recommended serving temperature for luminous clarity',
    },
    {
      id: 'bottle-volume',
      value: 330,
      suffix: 'ml',
      label: 'Signature Format',
      note: 'Editable bottle volume — configurable per release',
    },
    {
      id: 'sequence-frames',
      value: 120,
      suffix: '',
      label: 'Visual Story Frames',
      note: 'Precision scroll-driven assembly showcase',
    },
    {
      id: 'serve-ritual',
      value: 3,
      suffix: ' notes',
      label: 'Tasting Arc',
      note: 'Crisp nose, velvet mid-palate, crystalline finish',
    },
  ],
  storySections: [
    {
      id: 'introduction',
      chapter: '01',
      progressCenter: 0.1,
      range: [0.03, 0.21],
      align: 'left',
      eyebrow: '0.1 — INTRODUCTION',
      title: 'MEET VERDÉ',
      subtitle: 'Freshness, Reimagined.',
      body: 'An international luxury beverage aesthetic shaped around emerald glass, morning orchard crispness, and quiet poise.',
    },
    {
      id: 'experience',
      chapter: '02',
      progressCenter: 0.3,
      range: [0.23, 0.45],
      align: 'right',
      eyebrow: '0.3 — THE EXPERIENCE',
      title: 'PURE APPLE. PURE EXPERIENCE.',
      subtitle: 'Discover the natural beauty of apple freshness.',
      body: 'Golden-green light gathers around crisp green apples and cool mist—inviting an unhurried ritual of taste.',
    },
    {
      id: 'reveal',
      chapter: '03',
      progressCenter: 0.6,
      range: [0.5, 0.72],
      align: 'left',
      eyebrow: '0.6 — PRODUCT REVEAL',
      title: 'CRAFTED BY NATURE.',
      subtitle: 'An elegant expression of premium apple juice.',
      body: 'Beaded with cool condensation and framed in brushed gold typography, the VERDÉ flacon rises into focus.',
    },
    {
      id: 'finale',
      chapter: '04',
      progressCenter: 0.85,
      range: [0.76, 0.96],
      align: 'right',
      eyebrow: '0.85 — FINAL STORY',
      title: 'FRESHNESS HAS A NEW NAME.',
      subtitle: 'Nature, Bottled to Perfection.',
      body: 'Every detail—from liquid shimmer to glass weight—celebrates simplicity elevated to an art form.',
    },
  ],
  detailsSection: {
    eyebrow: 'Product Details',
    heading: 'MEET YOUR NEW FAVOURITE.',
    title: 'Precision in Every Curve',
    subtitle:
      'Designed to command the table with tactile glass geometry, luminous golden-green nectar, and crisp orchard character. Specifications below are editable brand copy.',
    specs: [
      {
        label: 'Product',
        value: 'VERDÉ Apple Juice',
        detail: 'Signature luxury apple beverage presentation',
      },
      {
        label: 'Format',
        value: '330 ml Glass Flacon',
        detail: 'Editable format specification — weighted base silhouette',
      },
      {
        label: 'Appearance',
        value: 'Luminous Golden-Green',
        detail: 'Translucent orchard hue with radiant light refraction',
      },
      {
        label: 'Serving Suggestion',
        value: 'Serve Chilled (4°C – 6°C)',
        detail: 'Enjoy neat in chilled stemware or over crystal ice',
      },
    ],
    tastingNotes: [
      {
        stage: 'First Nose',
        profile: 'Crisp Green Apple Peel',
        description:
          'Lifted orchard freshness reminiscent of freshly sliced green apples and cool morning air.',
      },
      {
        stage: 'Mid-Palate',
        profile: 'Silky Golden Balance',
        description:
          'Rounded orchard sweetness harmonized by lively, bright fruit crispness.',
      },
      {
        stage: 'Finish',
        profile: 'Clean & Radiant',
        description:
          'Light, poised, and refreshing—leaving a bright, memorable orchard impression.',
      },
    ],
  },
  freshnessSection: {
    eyebrow: 'Sensory Immersion',
    heading: 'FEEL THE FRESHNESS.',
    title: 'Captured at Peak Crispness',
    subtitle:
      'Golden-green ribbons of apple juice, suspended slices, and mist droplets come together in an atmosphere of chilled orchard serenity.',
    narrative:
      'Luxury in a natural beverage is restraint: letting crisp apple character, light, and glass speak without noise.',
    pillars: [
      {
        index: '01',
        title: 'Chilled Radiance',
        description:
          'Best experienced straight from cold storage when condensation beads across the emerald glass surface.',
      },
      {
        index: '02',
        title: 'Golden-Green Clarity',
        description:
          'Translucent nectar catches ambient studio and dining light with warm gold and fresh apple undertones.',
      },
      {
        index: '03',
        title: 'Effortless Poise',
        description:
          'Created for refined gatherings, quiet afternoons, and contemporary culinary pairings.',
      },
    ],
    sensoryMetrics: [
      {
        name: 'Crisp Orchard Aroma',
        score: 96,
        caption: 'Bright green apple lift & fresh peel character',
      },
      {
        name: 'Sweet-Tart Equilibrium',
        score: 94,
        caption: 'Harmonised golden juice & brisk brightness',
      },
      {
        name: 'Finish Clarity',
        score: 98,
        caption: 'Clean, feather-light refreshment',
      },
    ],
  },
  buyNowSection: {
    eyebrow: 'Acquire VERDÉ',
    heading: 'BRING HOME THE FRESHNESS.',
    subtitle:
      'Choose your preferred quantity or presentation format below and manage your selection directly in your bag.',
    configurationNote:
      'Client-side bag preview: connect your preferred commerce, fulfilment, and return policy endpoints before accepting live orders.',
    editions: [
      {
        id: 'single-bottle',
        name: 'VERDÉ Apple Juice — Single Bottle',
        subtitle: '1 × Signature Glass Flacon (Editable spec: 330 ml)',
        bottlesCount: 1,
        volumeLabel: '330 ml',
        priceNumeric: 12.9,
        priceFormatted: 'RM 12.90',
        badge: 'Signature',
      },
      {
        id: 'quartet-box',
        name: 'VERDÉ Quartet Tasting Set',
        subtitle: '4 × Signature Glass Flacons',
        bottlesCount: 4,
        volumeLabel: '4 × 330 ml',
        priceNumeric: 51.6,
        priceFormatted: 'RM 51.60',
        badge: 'Tasting Set',
      },
      {
        id: 'host-case',
        name: 'VERDÉ Host Collection',
        subtitle: '12 × Signature Glass Flacons',
        bottlesCount: 12,
        volumeLabel: '12 × 330 ml',
        priceNumeric: 154.8,
        priceFormatted: 'RM 154.80',
        badge: 'Entertaining',
      },
    ],
    highlights: [
      'Signature emerald-glass aesthetic presentation',
      'Serve chilled between 4°C and 6°C for optimal crispness',
      'Optional personal card message included in bag summary',
    ],
  },
};

export const PRODUCTS: Product[] = [VERDE_PRODUCT];
