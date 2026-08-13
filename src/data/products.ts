export interface Product {
  id: string;
  code: string;
  title: string;
  category: string;
  price: string;
  dimensions: string;
  material: string;
  finish: string;
  placement: string;
  description: string;
  mainImage: string;
  secondaryImages: string[];
  tags: string[];
  featured?: boolean;
  isHeroObject?: boolean;
}

export interface Category {
  id: string;
  name: string;
  count: number;
  image: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'artifacts',
    name: 'Artifacts',
    count: 24,
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80',
    description: 'Heritage hand-crafted relic replicas and artistic bronze keepsakes'
  },
  {
    id: 'showpieces',
    name: 'Showpieces',
    count: 32,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    description: 'Captivating accent statements designed to ignite conversation'
  },
  {
    id: 'wall-clocks',
    name: 'Wall Clocks',
    count: 18,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=1000&q=80',
    description: 'Architectural timepieces engineered in solid brass and natural marble'
  },
  {
    id: 'paintings',
    name: 'Paintings',
    count: 28,
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
    description: 'Bespoke canvas works, textured oil abstracts and gold-leaf art'
  },
  {
    id: 'murals',
    name: 'Murals',
    count: 15,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    description: '3D metallic wall sculptures and grand brass geometric reliefs'
  },
  {
    id: 'artificial-plants',
    name: 'Artificial Plants',
    count: 22,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1000&q=80',
    description: 'Botanically hyper-realistic silk greenery in handcrafted terracotta'
  },
  {
    id: 'vases',
    name: 'Vases',
    count: 30,
    image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=1000&q=80',
    description: 'Sculptural ceramic, fluted bronze and smoke-glass flower vessels'
  },
  {
    id: 'sculptures',
    name: 'Sculptures',
    count: 26,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    description: 'Contemporary figures and abstract dynamic forms cast in alloy & stone'
  },
  {
    id: 'decorative-objects',
    name: 'Decorative Objects',
    count: 35,
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80',
    description: 'Curated brass bowls, crystal pedestals and polished stone spheres'
  },
  {
    id: 'premium-home-accessories',
    name: 'Premium Home Accessories',
    count: 40,
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1000&q=80',
    description: 'Designer tray sets, agate coasters, leather organizers and incense burners'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'shilp-001',
    code: 'SD-SC-101',
    title: 'The Royal Stallion Bronze Sculpture',
    category: 'Sculptures',
    price: '₹ 28,500',
    dimensions: '22" H × 14" W × 8" D',
    material: 'Hand-cast Bronze Alloy & Black Granite Base',
    finish: 'Antique Champagne Gold Leaf & Deep Patina',
    placement: 'Foyer Console, Executive Desk, Living Room Mantel',
    description: 'A striking statement piece portraying grace and raw vitality. Hand-finished with 24K champagne gold patina over cast alloy metal, resting securely on a polished black granite pedestal.',
    mainImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Hero Collection', 'Best Seller', 'Bronze', 'Statue'],
    featured: true,
    isHeroObject: true
  },
  {
    id: 'shilp-002',
    code: 'SD-VA-204',
    title: 'Aethelgard Fluted Ceramic Vase',
    category: 'Vases',
    price: '₹ 14,200',
    dimensions: '18" H × 10" Dia',
    material: 'High-fire Matte Ceramic & Gold Rim Accent',
    finish: 'Smoked Warm Ivory with Electroplated Gold',
    placement: 'Dining Table Centerpiece, Side Credenza',
    description: 'Architectural geometry meets organic curves. Hand-turned by master potters with subtle vertical ribbed fluting and an electroplated champagne gold rim.',
    mainImage: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['New Arrival', 'Ceramic', 'Fluted'],
    featured: true
  },
  {
    id: 'shilp-003',
    code: 'SD-WC-309',
    title: 'Aurelia Brass & Carrara Marble Wall Clock',
    category: 'Wall Clocks',
    price: '₹ 22,800',
    dimensions: '28" Diameter × 2" Depth',
    material: 'Solid Brass Frame & Authentic Italian Carrara Marble',
    finish: 'Brushed Antique Gold & Natural Polished Marble',
    placement: 'Feature Living Room Wall, Formal Dining Area',
    description: 'An ethereal combination of heavy Italian Carrara marble disc framed in seamless brushed brass rings. Features silent quartz movement imported from Germany.',
    mainImage: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Luxury Timepiece', 'Marble', 'Brass'],
    featured: true
  },
  {
    id: 'shilp-004',
    code: 'SD-MU-412',
    title: 'Celestial Horizon 3D Metallic Wall Mural',
    category: 'Murals',
    price: '₹ 45,000',
    dimensions: '54" W × 28" H × 4" D',
    material: 'Hand-welded Iron Alloy & Brass Sheets',
    finish: 'Multi-tonal Champagne Gold, Obsidian & Bronze',
    placement: 'Main Sofa Accent Wall, Master Bedroom Bed Headrest Wall',
    description: 'A mesmerizing three-dimensional metallic wall sculpture crafted with overlapping concaved discs in champagne gold, deep bronze and obsidian black.',
    mainImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Wall Mural', '3D Art', 'Statement Piece'],
    featured: true
  },
  {
    id: 'shilp-005',
    code: 'SD-PA-501',
    title: 'Solitude in Gold — Hand-painted Oil Art',
    category: 'Paintings',
    price: '₹ 38,000',
    dimensions: '48" H × 36" W',
    material: 'Heavy Linen Canvas with Genuine Gold Leaf Overlay',
    finish: 'Framed in Floating Teak Wood Shadow Box',
    placement: 'Double-height Foyer Wall, Modern Office Suite',
    description: 'An original abstract canvas work featuring rich textured impasto brushwork, warm charcoal gradients and pure 24K gold leaf highlights.',
    mainImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Original Art', 'Gold Leaf', 'Abstract'],
    featured: true
  },
  {
    id: 'shilp-006',
    code: 'SD-AP-608',
    title: 'Ficus Lyrata Faux Botanical Tree in Clay Pot',
    category: 'Artificial Plants',
    price: '₹ 18,500',
    dimensions: '6.5 Feet Height',
    material: 'Silk Leaf Real-Touch Technology & Natural Timber Trunk',
    finish: 'Handmade Distressed Clay Pot with Moss Base',
    placement: 'Living Room Corner, Sunlit Patio Passage',
    description: 'Indistinguishable from live foliage. Crafted with real natural wood trunks and silk leaves featuring realistic natural leaf veins and soft tactile texture.',
    mainImage: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Botanical', 'Faux Plant', 'Greenery'],
    featured: false
  },
  {
    id: 'shilp-007',
    code: 'SD-AR-703',
    title: 'The Meditating Monk Hand-carved Artifact',
    category: 'Artifacts',
    price: '₹ 16,500',
    dimensions: '16" H × 12" W × 9" D',
    material: 'Reclaimed Teak Wood & Brass Wire Detailing',
    finish: 'Hand-waxed Natural Dark Walnut Finish',
    placement: 'Pooja Alcove, Study Room, Zen Garden Console',
    description: 'Carved from a single block of vintage teak wood by hereditary Indian artisans. Radiates serenity, balance, and timeless spiritual elegance.',
    mainImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Heritage', 'Artisan Crafted', 'Wood'],
    featured: false
  },
  {
    id: 'shilp-008',
    code: 'SD-SP-811',
    title: 'Lumina Geometric Crystal & Brass Bowl',
    category: 'Decorative Objects',
    price: '₹ 12,400',
    dimensions: '12" Dia × 6" H',
    material: 'Heavy Lead Crystal & Solid Brass Base',
    finish: 'Facet Cut Crystal with Polished Brass Foot',
    placement: 'Coffee Table Display, Cocktail Bar Tray',
    description: 'Captures and refracts ambient light into gorgeous geometric caustics across your room. Ideal as an opulent standalone table piece or potpourri bowl.',
    mainImage: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Crystal', 'Coffee Table', 'Luxury Accents'],
    featured: true
  },
  {
    id: 'shilp-009',
    code: 'SD-HA-905',
    title: 'Nero Marquina Agate & Brass Vanity Tray Set',
    category: 'Premium Home Accessories',
    price: '₹ 9,800',
    dimensions: '16" L × 10" W × 2" H',
    material: 'Spanish Black Marble & Gold Plated Brass Handles',
    finish: 'Mirror-polished Black Marble with Gold Vein Fill',
    placement: 'Dressing Console, Perfume Display, Master Suite',
    description: 'Elevate your daily ritual. Crafted from solid Nero Marquina black marble with custom gold-plated handles and velvet backing to protect delicate surfaces.',
    mainImage: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Marble Tray', 'Accessories', 'Vanity'],
    featured: false
  },
  {
    id: 'shilp-010',
    code: 'SD-SH-110',
    title: 'The Eternal Loop Infinite Kinetic Sculpture',
    category: 'Showpieces',
    price: '₹ 21,000',
    dimensions: '20" H × 11" W × 7" D',
    material: 'Forged Stainless Steel & Champagne Gold Electroplating',
    finish: 'High Polish Champagne Mirror Gold',
    placement: 'Executive Desk, Modern Shelving Wall',
    description: 'An abstract ribbon form with continuous fluid curves, symbolizing infinity and perpetual prosperity. Hand-polished to a seamless mirror sheen.',
    mainImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Kinetic Art', 'Modern', 'Gold'],
    featured: true,
    isHeroObject: false
  },
  {
    id: 'shilp-011',
    code: 'SD-SC-102',
    title: 'The Thinker Contemporary Human Figurine',
    category: 'Sculptures',
    price: '₹ 19,500',
    dimensions: '18" H × 9" W × 7" D',
    material: 'Cast Resin Alloy with Bronze Dust Inlay',
    finish: 'Smoked Graphite & Matte Champagne Gold Accents',
    placement: 'Library Credenza, Minimalist Study Desk',
    description: 'A modern contemplative figure capturing introspective poise and geometric simplicity. Smooth matte finish with subtle gold-brushed highlights.',
    mainImage: 'https://images.unsplash.com/photo-1561839561-b13bcfe95249?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Human Figure', 'Contemporary', 'Minimal'],
    featured: true
  },
  {
    id: 'shilp-012',
    code: 'SD-SC-103',
    title: 'Aura Cobalt Abstract Wave Sculpture',
    category: 'Sculptures',
    price: '₹ 24,000',
    dimensions: '21" H × 12" W × 6" D',
    material: 'Hand-blown Cobalt Crystal & Black Marble Base',
    finish: 'Translucent Ocean Blue & Polished Marble',
    placement: 'Sunlit Living Room Table, Foyer Entrance',
    description: 'Vibrant cobalt blue crystal frozen in fluid mid-motion. Captures sunlight and projects ethereal blue light caustics across minimalist interior walls.',
    mainImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Cobalt Glass', 'Abstract', 'Statement'],
    featured: true
  },
  {
    id: 'shilp-013',
    code: 'SD-SP-812',
    title: 'Astra Cosmonaut Metallic Explorer Showpiece',
    category: 'Showpieces',
    price: '₹ 15,800',
    dimensions: '15" H × 8" W × 7" D',
    material: 'Electroplated Chrome Alloy & Gold Mirror Visor',
    finish: 'High-gloss Platinum Chrome & 24K Gold Visor',
    placement: 'Contemporary Console, Media Wall, Creative Studio',
    description: 'A playful yet luxurious homage to exploration. Polished to a liquid mirror finish with a 24K gold electroplated helmet visor.',
    mainImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Astronaut', 'Pop Luxury', 'Chrome'],
    featured: true
  },
  {
    id: 'shilp-014',
    code: 'SD-SC-104',
    title: 'Grand Stag Noble Deer Bronze Figurine',
    category: 'Sculptures',
    price: '₹ 32,000',
    dimensions: '26" H × 16" W × 9" D',
    material: 'Solid Brass Casting & Rosewood Plinth',
    finish: 'Brushed Antique Gold Antlers & Satin Dark Bronze',
    placement: 'Grand Fireplace Mantel, Penthouse Lounge',
    description: 'Symbolizing majesty, serenity and abundance. Intricately detailed antlers finished in brushed antique gold with a heavy solid brass body.',
    mainImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80'
    ],
    tags: ['Deer Sculpture', 'Bronze', 'Noble'],
    featured: true
  }
];

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Archana & Rajesh Singhania',
    location: 'Saket Nagar, Indore',
    rating: 5,
    text: 'Shilp Decor transformed our entire formal living lounge. Their collection of 3D metallic murals and brass sculptures is completely unmatched in Indore. Exceptional personal service by the team!',
    purchasedItem: 'Celestial Horizon Mural & Stallion Bronze',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'r2',
    name: 'Dr. Vikramaditya Chouhan',
    location: 'Vijay Nagar, Indore',
    rating: 5,
    text: 'When designing our villa in Vijay Nagar, we were looking for art and showpieces that didn\'t look like mass-produced market items. Shilp Decor has gallery-grade curation. Highly recommended!',
    purchasedItem: 'Aurelia Marble Clock & Abstract Oil Painting',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'r3',
    name: 'Meenal & Siddharth Jain',
    location: 'Manoramaganj, Indore',
    rating: 5,
    text: 'Visited their Shree Arcade showroom. The tactile quality of their artifacts, brassware and artificial plants is exquisite. They even helped us visualize how pieces look together.',
    purchasedItem: 'Ficus Lyrata Tree & Agate Tray Set',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  }
];

export const LOOKBOOKS = [
  {
    id: 'lb-1',
    title: 'The Regal Royal Living Room',
    location: 'Saket Villa Residence, Indore',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'An atmospheric dark obsidian theme paired with antique champagne gold murals, low leather seating and ambient warm spotlighting.',
    itemsCount: 4
  },
  {
    id: 'lb-2',
    title: 'Minimalist Penthouse Foyer',
    location: 'Vijay Nagar Skyrise, Indore',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    description: 'Subtle fluted stoneware, handcrafted bronze stallion object and natural botanical touch welcoming guests with quiet luxury.',
    itemsCount: 3
  },
  {
    id: 'lb-3',
    title: 'Executive Master Suite Console',
    location: 'Race Course Road, Indore',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80',
    description: 'Monochromatic marble trays, scented crystal pots, and hand-cast abstract brass loops.',
    itemsCount: 5
  }
];
