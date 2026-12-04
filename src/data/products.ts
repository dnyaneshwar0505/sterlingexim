import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'prod-400-gsm',
    slug: '400-gsm-everyday-luxury-bath-towel',
    name: '400 GSM Everyday Luxury Bath Towel',
    subtitle: 'Fast-Drying 100% Cotton with Double Satin Dobby Border',
    gsm: 400,
    category: 'Bath Towels',
    shortDescription:
      'Engineered for everyday high-frequency laundering, balanced softness, and quick turnaround. Features a signature double-stripe dobby border and durable double-stitched hems.',
    fullDescription:
      'The STERLING EXIM 400 GSM Everyday Luxury Towel collection represents the optimum balance between plush handfeel, rapid absorbency, and quick laundering turnaround. Crafted from 100% pure long-staple ring-spun cotton, this series features a classic dual-stripe satin dobby border that adds understated elegance in commercial settings. The fine weave construction ensures minimal linting, dimensional stability through continuous institutional wash cycles, and robust tensile strength. Ideal for high-turnover hotels, fitness clubs, commercial laundries, and retail distribution.',
    features: [
      '100% Pure Natural Cotton for skin-friendly softness',
      'Ultra Soft & Plush handfeel without excess bulk',
      'High Absorbency with rapid moisture release',
      'Durable & Long Lasting double-needle side stitching',
      'Fine Weave Construction for low lint and shape retention',
      'Distinctive double-stripe satin dobby border accent',
    ],
    applications: [
      'Hotels & Boutique Stays',
      'Gyms & Fitness Centers',
      'Beach Clubs & Water Resorts',
      'Day Spas & Wellness Clinics',
      'Retail Department Stores & Private Labels',
    ],
    colors: [
      {
        name: 'Slate Blue',
        hex: '#5C768D',
        image: '/images/products/400gsm-slate-blue-bench.webp',
        benchImage: '/images/products/400gsm-slate-blue-bench.webp',
        ladderImage: '/images/products/400gsm-slate-blue-ladder.webp',
      },
      {
        name: 'Tuscan Terracotta',
        hex: '#C97A5E',
        image: '/images/products/400gsm-terracotta-bench.webp',
        benchImage: '/images/products/400gsm-terracotta-bench.webp',
        ladderImage: '/images/products/400gsm-terracotta-ladder.webp',
      },
      {
        name: 'Sunset Coral Red',
        hex: '#D95D5B',
        image: '/images/products/400gsm-coral-red-bench.webp',
        benchImage: '/images/products/400gsm-coral-red-bench.webp',
        ladderImage: '/images/products/400gsm-coral-red-ladder.webp',
      },
      {
        name: 'Blush Pink',
        hex: '#E598A8',
        image: '/images/products/400gsm-blush-pink-bench.webp',
        benchImage: '/images/products/400gsm-blush-pink-bench.webp',
        ladderImage: '/images/products/400gsm-blush-pink-ladder.webp',
      },
      {
        name: 'Royal Cobalt Blue',
        hex: '#2752B3',
        image: '/images/products/400gsm-royal-blue-bench.webp',
        benchImage: '/images/products/400gsm-royal-blue-bench.webp',
        ladderImage: '/images/products/400gsm-royal-blue-ladder.webp',
      },
    ],
    heroImage: '/images/products/400gsm-slate-blue-bench.webp',
    gallery: [
      {
        url: '/images/products/400gsm-slate-blue-bench.webp',
        alt: '400 GSM Slate Blue towel folded on luxury wooden bench by soaking tub',
        caption: 'Luxury bathroom setting showcasing natural drape and texture',
      },
      {
        url: '/images/products/400gsm-slate-blue-ladder.webp',
        alt: '400 GSM Slate Blue towel hanging on ladder with 100% cotton specifications',
        caption: 'Official specification and feature breakdown',
      },
      {
        url: '/images/products/400gsm-slate-blue-folded.webp',
        alt: '400 GSM Slate Blue towel studio folded view',
        caption: 'Precision double-stripe dobby border and hem finish',
      },
      {
        url: '/images/products/400gsm-terracotta-bench.webp',
        alt: '400 GSM Tuscan Terracotta towel in spa bathroom',
        caption: 'Warm terracotta tone with rich terry loop depth',
      },
      {
        url: '/images/products/400gsm-coral-red-bench.webp',
        alt: '400 GSM Sunset Coral towel folded display',
        caption: 'Vibrant reactive dye with high colorfastness',
      },
      {
        url: '/images/products/400gsm-blush-pink-bench.webp',
        alt: '400 GSM Blush Pink towel in modern bath',
        caption: 'Soft pastel palette for boutique spa and lifestyle retail',
      },
      {
        url: '/images/products/400gsm-royal-blue-bench.webp',
        alt: '400 GSM Royal Cobalt Blue towel on wooden bench',
        caption: 'Rich royal blue for sports, hospitality, and club amenities',
      },
    ],
    specifications: {
      material: '100% Pure Long-Staple Ring-Spun Cotton',
      gsm: 400,
      yarnType: '16s / 20s ring-spun cotton terry loops',
      weave: 'Fine terry loop weave with high pile density',
      border: 'Dual-stripe satin dobby woven border',
      standardSizes: [
        { name: 'Bath Towel', metric: '70 x 140 cm', imperial: '27 x 54 in' },
        { name: 'Hand Towel', metric: '40 x 70 cm', imperial: '16 x 28 in' },
        { name: 'Face Towel / Washcloth', metric: '30 x 30 cm', imperial: '12 x 12 in' },
      ],
      packaging:
        'Individual polybag or master polybag per 6/12 units; packed in heavy-duty 7-ply export cartons or compressed ocean bales.',
      customization:
        'Custom woven labels, barcode hangtags, bespoke embroidery, custom pantone dyeing available for container volumes.',
      moq: '1,200 pcs per color (standard) / custom trial batches negotiable upon inquiry',
    },
    brochurePdf: '/downloads/sterling-exim-400-gsm-catalogue.pdf',
    featured: true,
  },
  {
    id: 'prod-500-gsm',
    slug: '500-gsm-premium-plush-bath-towel',
    name: '500 GSM Premium Plush Bath Towel',
    subtitle: 'Heavyweight Spa-Grade Luxury with Triple Dobby Border',
    gsm: 500,
    category: 'Luxury Collection',
    shortDescription:
      'Substantial 500 GSM density delivering deep moisture absorption, ultra-plush touch, and prestige presentation. Styled with a regal triple-stripe dobby band.',
    fullDescription:
      'Designed for 5-star hospitality, premium wellness sanctuaries, and discerning retail buyers, the STERLING EXIM 500 GSM collection provides heavy, cloud-like softness with outstanding water absorption. Sourced from high-grade combed cotton fibers, each towel features dense terry loops that rebound after washing. The triple satin dobby border conveys elevated craftsmanship. Thoroughly tested for tear resistance, shrinkage stability, and wash-fastness under demanding institutional conditions.',
    features: [
      'Substantial 500 GSM weight for deep plushness & thermal comfort',
      'Combed 100% natural cotton yarns for velvet-smooth touch',
      'Enhanced absorbency — soaks moisture immediately without damp residue',
      'Reinforced double-stitch lock hemming prevents unraveling',
      'Triple-stripe decorative dobby border for a five-star aesthetic',
      'Excellent resistance to fiber pilling and shedding',
    ],
    applications: [
      '5-Star Hotels & Luxury Resorts',
      'Executive Day Spas & Thermal Baths',
      'Premium Bed & Bath Retail Collections',
      'Corporate Gift Sets & Hospitality Suites',
      'High-End Residential Distributors',
    ],
    colors: [
      {
        name: 'Tuscan Rust / Terracotta',
        hex: '#B86A4D',
        image: '/images/products/500gsm-terracotta-bench.webp',
        benchImage: '/images/products/500gsm-terracotta-bench.webp',
        ladderImage: '/images/products/500gsm-terracotta-ladder.webp',
      },
      {
        name: 'Slate Blue',
        hex: '#5C768D',
        image: '/images/products/500gsm-slate-blue-bench.webp',
        benchImage: '/images/products/500gsm-slate-blue-bench.webp',
        ladderImage: '/images/products/500gsm-slate-blue-ladder.webp',
      },
      {
        name: 'Crimson Coral Red',
        hex: '#C53D42',
        image: '/images/products/500gsm-coral-red-bench.webp',
        benchImage: '/images/products/500gsm-coral-red-bench.webp',
        ladderImage: '/images/products/500gsm-coral-red-ladder.webp',
      },
      {
        name: 'Royal Cobalt Blue',
        hex: '#1F479E',
        image: '/images/products/500gsm-royal-blue-bench.webp',
        benchImage: '/images/products/500gsm-royal-blue-bench.webp',
        ladderImage: '/images/products/500gsm-royal-blue-ladder.webp',
      },
    ],
    heroImage: '/images/products/500gsm-terracotta-bench.webp',
    gallery: [
      {
        url: '/images/products/500gsm-terracotta-bench.webp',
        alt: '500 GSM Terracotta towel styled on bath bench with triple dobby border',
        caption: '500 GSM dense pile on rustic teak bench in sunlit bath',
      },
      {
        url: '/images/products/500gsm-terracotta-ladder.webp',
        alt: '500 GSM Terracotta towel hanging on ladder with official feature badges',
        caption: '500 GSM verified features: 100% cotton, plush & absorbent',
      },
      {
        url: '/images/products/500gsm-slate-blue-bench.webp',
        alt: '500 GSM Slate Blue towel folded on bench by bathtub',
        caption: 'Triple satin dobby border detail in Slate Blue',
      },
      {
        url: '/images/products/500gsm-slate-blue-ladder.webp',
        alt: '500 GSM Slate Blue towel displayed on spa ladder',
        caption: 'Full towel drape displaying generous 70x140 cm dimension',
      },
      {
        url: '/images/products/500gsm-coral-red-bench.webp',
        alt: '500 GSM Crimson Coral towel on bench',
        caption: 'Vivid color retention and thick hemmed borders',
      },
      {
        url: '/images/products/500gsm-royal-blue-bench.webp',
        alt: '500 GSM Royal Blue folded towels',
        caption: 'Commercial-grade plush loops in deep royal cobalt',
      },
    ],
    specifications: {
      material: '100% Premium Combed Cotton',
      gsm: 500,
      yarnType: 'High-twist combed cotton ground with soft pile loops',
      weave: 'Heavyweight double-loop terry weave',
      border: 'Architectural triple-stripe woven dobby band',
      standardSizes: [
        { name: 'Bath Towel', metric: '70 x 140 cm', imperial: '27 x 54 in' },
        { name: 'Bath Sheet', metric: '90 x 150 cm', imperial: '35 x 59 in' },
        { name: 'Hand Towel', metric: '50 x 90 cm', imperial: '20 x 35 in' },
      ],
      packaging:
        'Silica gel desiccants included, individual poly protective sleeves, packed in export 7-ply seaworthy corrugated boxes.',
      customization:
        'Jacquard woven logos, tone-on-tone embroidery, satin ribbon banding, retail barcode cards, custom pantone dyelots.',
      moq: '1,000 pcs per color / full container load discounts apply',
    },
    brochurePdf: '/downloads/sterling-exim-500-gsm-catalogue.pdf',
    featured: true,
  },
  {
    id: 'prod-classic-maroon',
    slug: 'classic-dobby-maroon-bath-towel',
    name: 'Classic Chevron Dobby Bath Towel — Deep Maroon',
    subtitle: 'Regal Wine Red Palette with Woven Herringbone Dobby Band',
    gsm: 450,
    category: 'Hospitality Towels',
    shortDescription:
      'Distinguished deep maroon wine red tone with a signature woven chevron/herringbone dobby border. Premium visual presence for high-end boutique and wellness establishments.',
    fullDescription:
      'The Classic Chevron Dobby series in Deep Maroon offers sophisticated warmth and understated authority. Crafted from 100% pure natural cotton, this bath towel is distinguished by its wide textured herringbone dobby header band. Its rich wine-burgundy tone disguises routine wear while delivering a sumptuous tactile experience. Perfect for country clubs, wine valley boutique resorts, luxury salon spas, and retail bath boutiques looking for warm, opulent neutral alternatives.',
    features: [
      '100% Pure Natural Cotton with rich terry density',
      'Textured chevron herringbone dobby border band',
      'Deep wine maroon reactive dye with high washfastness',
      'Exceptional absorbency for rapid drying and comfort',
      'Reinforced double-stitched perimeter hems for longevity',
      'Stitched to perfection for spa-like hospitality presentation',
    ],
    applications: [
      'Boutique Luxury Resorts & Lodges',
      'Wine Country Spas & Wellness Retreats',
      'Executive Clubs & Country Club Locker Rooms',
      'Upscale Salons & Day Spas',
      'Premium Autumn/Winter Retail Collections',
    ],
    colors: [
      {
        name: 'Deep Wine Maroon',
        hex: '#5E1925',
        image: '/images/products/maroon-bath-towel-stack.webp',
        benchImage: '/images/products/maroon-bath-towel-stack.webp',
        ladderImage: '/images/products/maroon-bath-towel-ladder.webp',
      },
    ],
    heroImage: '/images/products/maroon-bath-towel-stack.webp',
    gallery: [
      {
        url: '/images/products/maroon-bath-towel-stack.webp',
        alt: 'Stack of 3 deep maroon bath towels on marble bathroom vanity with candle and dispenser',
        caption: 'Stack of 3 Deep Maroon towels showcasing lush stack height and dobby band',
      },
      {
        url: '/images/products/maroon-bath-towel-ladder.webp',
        alt: 'Deep maroon bath towel hanging on wooden ladder in luxury spa bathroom',
        caption: 'Full-length hanging drape displaying the herringbone dobby header',
      },
    ],
    specifications: {
      material: '100% Pure Natural Cotton',
      gsm: '450–480 GSM (Heavyweight Spa Grade)',
      yarnType: '100% ring-spun terry loops',
      weave: 'Plush terry weave with textured dobby header',
      border: 'Wide woven chevron / herringbone dobby band',
      standardSizes: [
        { name: 'Bath Towel', metric: '70 x 140 cm', imperial: '27 x 54 in' },
        { name: 'Hand Towel', metric: '40 x 70 cm', imperial: '16 x 28 in' },
      ],
      packaging:
        'Standard export packaging: 6 units per polybag, export grade corrugated master cartons.',
      customization:
        'Custom woven labels, custom embroidery, bespoke sizes and weights on inquiry.',
      moq: '1,200 pcs / negotiable for multi-product container orders',
    },
    brochurePdf: '/downloads/sterling-exim-luxury-maroon-catalogue.pdf',
    featured: true,
  },
  {
    id: 'prod-milky-white',
    slug: 'milky-white-hotel-spa-bath-towel',
    name: 'Milky White Pure Cotton Hotel & Spa Towel',
    subtitle: 'Signature Champagne Dobby Accent with 100% Ring-Spun Cotton',
    gsm: 450,
    category: 'Hotel & Spa Collection',
    shortDescription:
      'Immaculate optical milky white finish with subtle champagne satin dobby border stripes. Engineered for luxury hotel suites, high-end resort bathrooms, and premium bath amenities.',
    fullDescription:
      'The STERLING EXIM Milky White Collection is the quintessential benchmark for luxury hospitality and spa amenities. Crafted from pure 100% natural long-staple ring-spun cotton, it features an ultra-clean milky white colorway bordered with subtle dual-stripe champagne dobby accents. Its dense, plush terry pile delivers rapid capillary absorbency while standing up to high-frequency commercial institutional washing without graying or fiber deterioration. Built to deliver an unforgettable five-star guest experience.',
    features: [
      '100% Pure Long-Staple Ring-Spun Cotton',
      'Pristine Milky White hue with high brightness retention',
      'Signature champagne-gold satin dobby border stripes',
      'Ultra-soft, cloud-like handfeel with high loop density',
      'Rapid water absorption with quick drying turnaround',
      'Double-stitched reinforced perimeter lockstitch hems',
      'Chlorine-resistant and peroxide bleach safe for hotel laundering',
    ],
    applications: [
      'Luxury 5-Star & 4-Star Hotels',
      'Boutique Hospitality & Private Villas',
      'Thermal Spas & Wellness Retreats',
      'Executive Health Clubs & Private Gyms',
      'Hospitality Procurement & Linen Rental Services',
    ],
    colors: [
      {
        name: 'Milky White',
        hex: '#FAF9F6',
        image: '/images/products/milky-white-bed-stack.webp',
        benchImage: '/images/products/milky-white-bed-stack.webp',
        ladderImage: '/images/products/milky-white-bed-stack.webp',
      },
    ],
    heroImage: '/images/products/milky-white-bed-stack.webp',
    gallery: [
      {
        url: '/images/products/milky-white-bed-stack.webp',
        alt: 'Milky White luxury towel set stacked on pristine hotel king bed setting',
        caption: 'Luxury guest suite bed display with multi-piece towel set',
      },
    ],
    specifications: {
      material: '100% Pure Long-Staple Ring-Spun Cotton',
      gsm: 450,
      yarnType: '16s / 20s ring-spun cotton terry loops',
      weave: 'Plush high-density terry pile with smooth dobby header',
      border: 'Dual-stripe champagne satin woven dobby border',
      standardSizes: [
        { name: 'Bath Towel', metric: '70 x 140 cm', imperial: '27 x 54 in' },
        { name: 'Bath Sheet', metric: '90 x 150 cm', imperial: '35 x 59 in' },
        { name: 'Hand Towel', metric: '40 x 70 cm', imperial: '16 x 28 in' },
        { name: 'Face Towel / Washcloth', metric: '30 x 30 cm', imperial: '12 x 12 in' },
        { name: 'Bath Mat', metric: '50 x 70 cm', imperial: '20 x 28 in' },
      ],
      packaging:
        'Standard B2B export packaging: 6 units per protective sealed polybag, master 7-ply heavy-duty seaworthy corrugated cartons.',
      customization:
        'Jacquard woven client logo in header, private label satin wash tags, barcode labeling, customized container assortment.',
      moq: '1,200 pcs / negotiable for combined container load orders',
    },
    brochurePdf: '/downloads/sterling-exim-milky-white-catalogue.pdf',
    featured: true,
  },
];

export const allProductCategories = [
  'All Products',
  'Hotel & Spa Collection',
  '400 GSM Series',
  '500 GSM Luxury',
  'Classic Dobby Series',
] as const;
