// Catalogue for the prototype storefront.
// GreenLife families, sizes and starting prices come from greenlifebamboo.in.
// Retail pack prices beyond the published "from" prices, ratings and review
// counts are demo values for the client prototype.

const gl = (f) => `images/gl/${f}`
const decor = (f) => `images/decor/${f}`

export const CATEGORIES = [
  {
    slug: 'skewers',
    name: 'Skewers & sticks',
    blurb: 'BBQ, kebab, potato twister and party sticks, 4 to 24 inch.',
    image: gl('cat-skewers.webp'),
  },
  {
    slug: 'flag-paddle',
    name: 'Flag & paddle skewers',
    blurb: 'Teppo, flag and paddle picks for canapés and sliders.',
    image: gl('cat-paddle.jpg'),
  },
  {
    slug: 'kulfi-lollipop',
    name: 'Kulfi & lollipop sticks',
    blurb: 'Kulfi, popsicle and lollipop sticks, plus ice cream spoons.',
    image: gl('cat-kulfi.webp'),
  },
  {
    slug: 'chopsticks',
    name: 'Chopsticks',
    blurb: 'Snap-apart, tensoge and twin chopsticks for takeaway.',
    image: gl('cat-chopsticks.webp'),
  },
  {
    slug: 'stirrers',
    name: 'Coffee stirrers',
    blurb: 'Smooth, splinter-free stirrers from 90 to 140 mm.',
    image: gl('cat-stirrers.jpg'),
  },
  {
    slug: 'personal-care',
    name: 'Personal care',
    blurb: 'Bamboo ear buds, toothbrushes and combs.',
    image: gl('cat-earbuds.webp'),
  },
  {
    slug: 'home-decor',
    name: 'Bamboo home decor',
    blurb: 'Lamps, kitchenware, desk essentials and daily care, made from bamboo.',
    image: decor('hanging-lamp.jpg'),
    isNew: true,
    subs: [
      { slug: 'lighting', name: 'Home décor & lighting' },
      { slug: 'kitchen', name: 'Kitchen & dining' },
      { slug: 'stationery', name: 'Stationery & office' },
      { slug: 'care', name: 'Personal care & hygiene' },
    ],
  },
]

// Common pack ladders for food-service sticks
const packs = (p100, mrpFactor = 1.25) => [
  { label: 'Pack of 100', price: p100, mrp: Math.round(p100 * mrpFactor) },
  { label: 'Pack of 500', price: Math.round(p100 * 4.2), mrp: Math.round(p100 * 4.2 * mrpFactor) },
  { label: '1 kg bulk', price: Math.round(p100 * 7.5), mrp: Math.round(p100 * 7.5 * mrpFactor) },
]

const FOOD_SAFE = ['No bleach, wax or coating', 'Kiln dried below 12% moisture', '±0.1 mm diameter tolerance']

export const PRODUCTS = [
  // ---------- Skewers & sticks ----------
  {
    id: 'bamboo-skewer',
    name: 'Bamboo Skewers',
    category: 'skewers',
    tagline: '42 sizes, 4–24 inch, for BBQ, kebabs and fruit picks',
    desc: 'Our best-selling skewer, cut, gauged and polished on our own line in Bengaluru. Strong enough for a loaded seekh kebab, fine enough for a cheese board.',
    images: [gl('p-skewer.png'), gl('fam/bamboo-skewer-4.jpg'), gl('fam/bamboo-skewer-1.jpg')],
    sizes: [
      { label: '4 in · 2.5 mm', delta: 0 },
      { label: '6 in · 3 mm', delta: 5 },
      { label: '8 in · 3 mm', delta: 10 },
      { label: '10 in · 4 mm', delta: 15 },
      { label: '12 in · 4 mm', delta: 20 },
      { label: '16 in · 5 mm', delta: 35 },
    ],
    variants: [
      { label: 'Pack of 50', price: 15, mrp: 20 },
      ...packs(28),
    ],
    rating: 4.7, reviews: 1284, badge: 'Bestseller', bestseller: true,
    features: FOOD_SAFE,
    specs: { Material: 'Natural bamboo', 'Length': '4–24 inch', Diameter: '1–6 mm', HSN: '1401', 'GST': '5% (inclusive)' },
  },
  {
    id: 'potato-skewer',
    name: 'Potato Twister Skewers',
    category: 'skewers',
    tagline: 'Long, thick sticks for tornado and spiral potatoes',
    desc: 'Built for street-food carts: 12 to 16 inch long and up to 5 mm thick, so a spiral potato holds its shape through the fryer.',
    images: [gl('p-potato.png'), gl('fam/potato-skewer-4.jpg'), gl('fam/potato-skewer-1.jpg')],
    sizes: [
      { label: '12 in · 4 mm', delta: 0 },
      { label: '14 in · 4.5 mm', delta: 10 },
      { label: '16 in · 5 mm', delta: 20 },
    ],
    variants: [
      { label: 'Pack of 50', price: 50, mrp: 65 },
      { label: 'Pack of 100', price: 90, mrp: 115 },
      { label: 'Pack of 500', price: 399, mrp: 499 },
    ],
    rating: 4.6, reviews: 412, bestseller: true,
    features: ['Fryer-safe, no splinters', 'Holds a full spiral potato', ...FOOD_SAFE.slice(0, 1)],
    specs: { Material: 'Natural bamboo', Length: '12–16 inch', Diameter: '4–5 mm', 'Pieces per kg': '179–373' },
  },
  {
    id: 'hot-dog-stick',
    name: 'Korean Hot Dog Sticks',
    category: 'skewers',
    tagline: 'Thick 8 inch sticks for corn dogs and cheese dogs',
    desc: 'A sturdy 8 inch stick that takes the weight of a batter-coated Korean hot dog without bending.',
    images: [gl('p-hotdog.webp')],
    sizes: [
      { label: '8 in · 4 mm', delta: 0 },
      { label: '8 in · 5 mm', delta: 10 },
    ],
    variants: [
      { label: 'Pack of 100', price: 90, mrp: 115 },
      { label: 'Pack of 500', price: 399, mrp: 499 },
    ],
    rating: 4.5, reviews: 238, isNew: true,
    features: ['Takes heavy batter', 'Flat-cut end for grip', ...FOOD_SAFE.slice(0, 1)],
    specs: { Material: 'Natural bamboo', Length: '8 inch (203 mm)', Diameter: '4–5 mm' },
  },
  {
    id: 'kebab-skewer',
    name: 'Kebab Skewers',
    category: 'skewers',
    tagline: 'Long flat-grip skewers for tikka and seekh',
    desc: 'Extra-long skewers for tandoor and grill work. The thicker gauge keeps paneer and chicken tikka from spinning.',
    images: [gl('fam/kebab-skewer-1.webp')],
    sizes: [
      { label: '12 in · 5 mm', delta: 0 },
      { label: '14 in · 5 mm', delta: 10 },
    ],
    variants: packs(80),
    rating: 4.6, reviews: 307,
    features: ['Grill and tandoor safe', ...FOOD_SAFE.slice(0, 2)],
    specs: { Material: 'Natural bamboo', Length: '12–14 inch', Diameter: '5 mm' },
  },
  {
    id: 'bamboo-stick',
    name: 'Plain Bamboo Sticks',
    category: 'skewers',
    tagline: 'Blunt-end sticks for crafts, plants and candy floss',
    desc: 'The same polished bamboo, with a blunt end. 19 sizes for craft kits, plant support and candy floss carts.',
    images: [gl('fam/bamboo-stick-1.webp'), gl('fam/bamboo-stick-4.webp')],
    sizes: [
      { label: '6 in · 3 mm', delta: 0 },
      { label: '10 in · 4 mm', delta: 10 },
      { label: '16 in · 5 mm', delta: 20 },
    ],
    variants: packs(30),
    rating: 4.4, reviews: 156,
    features: ['Blunt, child-safe end', 'Smooth polished finish'],
    specs: { Material: 'Natural bamboo', Sizes: '19 stocked sizes' },
  },
  {
    id: 'toothpick',
    name: 'Bamboo Toothpicks',
    category: 'skewers',
    tagline: 'Double-pointed 6.5 cm picks',
    desc: 'Fine 2 mm toothpicks with two sharp tips. A drop-in replacement for plastic picks at the restaurant counter.',
    images: [gl('fam/toothpick-1.webp')],
    variants: [
      { label: 'Pack of 500', price: 25, mrp: 35 },
      { label: 'Pack of 2000', price: 89, mrp: 120 },
    ],
    rating: 4.5, reviews: 521, bestseller: true,
    features: ['Double-pointed', ...FOOD_SAFE.slice(0, 1)],
    specs: { Material: 'Natural bamboo', Size: '6.5 cm × 2 mm' },
  },
  {
    id: 'balloon-stick',
    name: 'Balloon Sticks',
    category: 'skewers',
    tagline: '40 cm sticks for balloon holders and event décor',
    desc: 'Plastic-free balloon holders for birthdays, store launches and weddings. Not for food use.',
    images: [gl('p-balloon.png'), gl('fam/balloon-stick-4.jpg')],
    sizes: [
      { label: '40 cm · 2.5 mm', delta: 0 },
      { label: '40 cm · 3 mm', delta: 10 },
      { label: '40 cm · 4 mm', delta: 20 },
    ],
    variants: [
      { label: 'Pack of 100', price: 45, mrp: 56 },
      { label: 'Pack of 500', price: 175, mrp: 219 },
      { label: 'Pack of 1000', price: 335, mrp: 419 },
    ],
    rating: 4.3, reviews: 98,
    features: ['Replaces plastic balloon sticks', 'Takes cups and ribbons'],
    specs: { Material: 'Natural bamboo', Length: '40 cm', Diameter: '2.5–5 mm', Use: 'Non-food' },
  },

  // ---------- Flag & paddle ----------
  {
    id: 'flag-skewer',
    name: 'Flag Skewers',
    category: 'flag-paddle',
    tagline: 'Picks with a flat flag, for sliders and club sandwiches',
    desc: 'A flat flag at the top gives your label, logo or pinch grip a home. Eight sizes from 12 cm to 12 inch.',
    images: [gl('fam/flag-skewer-4.jpg'), gl('fam/flag-skewer-1.jpg')],
    sizes: [
      { label: '12 cm · 3 mm', delta: 0 },
      { label: '7 in · 3 mm', delta: 8 },
      { label: '9 in · 3 mm', delta: 15 },
    ],
    variants: packs(40),
    rating: 4.6, reviews: 189,
    features: ['Printable flag for branding', ...FOOD_SAFE.slice(0, 1)],
    specs: { Material: 'Natural bamboo', Length: '12 cm – 12 inch', Diameter: '3 mm' },
  },
  {
    id: 'paddle-skewer',
    name: 'Paddle (Teppo) Skewers',
    category: 'flag-paddle',
    tagline: 'Paddle-top picks for canapés and yakitori',
    desc: 'Japanese-style teppo skewers with a flat paddle grip. They lie flat on a plate and look good doing it.',
    images: [gl('fam/peddle-skewer-4.jpg'), gl('fam/peddle-skewer-2.jpg'), gl('fam/peddle-skewer-1.jpg')],
    sizes: [
      { label: '9 cm', delta: 0 },
      { label: '12 cm', delta: 8 },
      { label: '15 cm', delta: 15 },
    ],
    variants: packs(45),
    rating: 4.8, reviews: 264, badge: 'Top rated', bestseller: true,
    features: ['Lies flat on the plate', 'Paddle takes a logo print'],
    specs: { Material: 'Natural bamboo', Sizes: '13 stocked sizes' },
  },

  // ---------- Kulfi & lollipop ----------
  {
    id: 'kulfi-sticks',
    name: 'Bamboo Kulfi Sticks',
    category: 'kulfi-lollipop',
    tagline: 'Flat 6 inch sticks for matka kulfi and malai bars',
    desc: 'A flat 10 × 2 mm stick that sits firm in a frozen kulfi and stays splinter-free in the mouth.',
    images: [gl('p-kulfi.png'), gl('fam/kulfi-sticks-4.jpg'), gl('fam/kulfi-sticks-2.jpg')],
    sizes: [
      { label: '6 in flat', delta: 0 },
      { label: '7 in round', delta: 10 },
      { label: '9 in round', delta: 20 },
    ],
    variants: [
      { label: 'Pack of 100', price: 60, mrp: 75 },
      { label: 'Pack of 500', price: 260, mrp: 325 },
      { label: 'Pack of 1000', price: 499, mrp: 625 },
    ],
    rating: 4.7, reviews: 643, badge: 'Bestseller', bestseller: true,
    features: ['Freezer-safe', 'Smooth rounded edges', ...FOOD_SAFE.slice(0, 1)],
    specs: { Material: 'Natural bamboo', Size: '6 inch, 10 × 2 mm', 'Pieces per kg': '421' },
  },
  {
    id: 'popsicle-sticks',
    name: 'Popsicle Sticks',
    category: 'kulfi-lollipop',
    tagline: 'Rounded sticks for ice lollies and craft',
    desc: 'Rounded-end sticks for homemade ice lollies, school crafts and stirring.',
    images: [gl('fam/popsicle-sticks-1.webp')],
    variants: packs(55),
    rating: 4.5, reviews: 211,
    features: ['Rounded ends', 'Freezer-safe'],
    specs: { Material: 'Natural bamboo', Sizes: '2 stocked sizes' },
  },
  {
    id: 'lollipop-sticks',
    name: 'Lollipop Sticks',
    category: 'kulfi-lollipop',
    tagline: 'Round sticks for lollipops and cake pops',
    desc: 'Heat-tolerant round sticks for hard candy, cake pops and chocolate lollies.',
    images: [gl('fam/lollipop-sticks-1.webp')],
    sizes: [
      { label: '4 in · 3 mm', delta: 0 },
      { label: '6 in · 4 mm', delta: 10 },
    ],
    variants: packs(50),
    rating: 4.4, reviews: 134,
    features: ['Takes hot sugar', ...FOOD_SAFE.slice(0, 1)],
    specs: { Material: 'Natural bamboo', Sizes: '4 stocked sizes' },
  },
  {
    id: 'ice-cream-spoon',
    name: 'Ice Cream Spoons',
    category: 'kulfi-lollipop',
    tagline: '9.5 cm tasting spoons for cups and samples',
    desc: 'Small bamboo spoons for ice cream cups, dessert samples and sweet shops.',
    images: [gl('fam/ice-cream-spoon-1.webp')],
    variants: [
      { label: 'Pack of 100', price: 65, mrp: 85 },
      { label: 'Pack of 500', price: 289, mrp: 360 },
    ],
    rating: 4.3, reviews: 87, isNew: true,
    features: ['Replaces plastic tasting spoons'],
    specs: { Material: 'Natural bamboo', Size: '9.5 cm' },
  },

  // ---------- Chopsticks ----------
  {
    id: 'chopsticks',
    name: 'Bamboo Chopsticks',
    category: 'chopsticks',
    tagline: 'Snap-apart 20 cm chopsticks for ramen and sushi',
    desc: 'Waribashi-style chopsticks that snap cleanly apart. Round, tensoge and twin styles for pan-Asian takeaway.',
    images: [gl('p-chopsticks.webp'), gl('p-chopsticks2.webp')],
    sizes: [
      { label: '20 cm · 5 mm round', delta: 0 },
      { label: '20 cm · 5.5 mm round', delta: 10 },
      { label: '20 cm twin', delta: 15 },
    ],
    variants: [
      { label: '40 pairs', price: 70, mrp: 90 },
      { label: '100 pairs', price: 160, mrp: 199 },
      { label: '500 pairs', price: 720, mrp: 899 },
    ],
    rating: 4.6, reviews: 455, bestseller: true,
    features: ['Clean snap, no splinters', 'Individually sleeved option'],
    specs: { Material: 'Natural bamboo', Length: '20 cm', HSN: '4419' },
  },
  {
    id: 'tensoge-chopsticks',
    name: 'Tensoge Chopsticks',
    category: 'chopsticks',
    tagline: 'Tapered, chamfered chopsticks for restaurants',
    desc: 'Tensoge chopsticks taper at both ends and have chamfered edges, the style Japanese restaurants use.',
    images: [gl('fam/tensoge-chopsticks-4.jpg'), gl('fam/tensoge-chopsticks-1.jpg'), gl('fam/tensoge-chopsticks-2.jpg')],
    sizes: [
      { label: '200 mm', delta: 0 },
      { label: '230 mm', delta: 15 },
    ],
    variants: [
      { label: '50 pairs', price: 90, mrp: 115 },
      { label: '100 pairs', price: 170, mrp: 215 },
    ],
    rating: 4.7, reviews: 122,
    features: ['Tapered both ends', 'Chamfered edges'],
    specs: { Material: 'Natural bamboo', Length: '200–230 mm' },
  },

  // ---------- Stirrers ----------
  {
    id: 'coffee-stirrers',
    name: 'Coffee Stirrers',
    category: 'stirrers',
    tagline: 'Flat stirrers in 90, 110, 120 and 140 mm',
    desc: 'Smooth flat stirrers for cafés, offices and vending counters. No taste, no plastic, no splinters.',
    images: [gl('cat-stirrers.jpg')],
    sizes: [
      { label: '90 mm', delta: 0 },
      { label: '110 mm', delta: 5 },
      { label: '140 mm', delta: 12 },
    ],
    variants: [
      { label: 'Pack of 500', price: 55, mrp: 70 },
      { label: 'Pack of 1000', price: 99, mrp: 129 },
    ],
    rating: 4.6, reviews: 389, bestseller: true,
    features: ['Leaves no taste', 'Smooth rounded tip'],
    specs: { Material: 'Natural bamboo', Length: '90–140 mm', HSN: '4421' },
  },

  // ---------- Personal care (GreenLife) ----------
  {
    id: 'earbud-sticks',
    name: 'Bamboo Ear Buds',
    category: 'personal-care',
    tagline: 'Cotton buds on a bamboo stem',
    desc: 'Soft cotton tips on a 7.5 cm bamboo stem. Compostable after use.',
    images: [gl('fam/earbud-sticks-1.webp'), gl('cat-earbuds.webp')],
    variants: [
      { label: 'Pack of 100', price: 60, mrp: 80 },
      { label: 'Pack of 300', price: 159, mrp: 210 },
    ],
    rating: 4.5, reviews: 702, bestseller: true,
    features: ['100% cotton tips', 'Compostable stem'],
    specs: { Material: 'Bamboo and cotton', Size: '7.5 cm × 2.5 mm', HSN: '9616' },
  },

  // ---------- NEW: Bamboo home decor ----------
  {
    id: 'hanging-lamp',
    name: 'Bamboo Hanging Lamp',
    category: 'home-decor', sub: 'lighting',
    tagline: 'Hand-woven pendant that throws a warm, patterned glow',
    desc: 'A hand-woven bamboo shade on a cotton cord. The open weave scatters light into soft patterns on the ceiling and walls.',
    images: [decor('hanging-lamp.jpg'), decor('hanging-lamp-2.jpg')],
    sizes: [
      { label: 'Small · 25 cm', delta: 0 },
      { label: 'Medium · 35 cm', delta: 600 },
      { label: 'Large · 45 cm', delta: 1300 },
    ],
    variants: [{ label: 'Shade with cord', price: 1200, mrp: 1599 }],
    rating: 4.8, reviews: 96, badge: 'New', isNew: true, bestseller: true,
    features: ['Hand-woven by artisans in the North-East', 'E27 holder, 1.5 m cotton cord', 'Bulb not included'],
    specs: { Material: 'Bamboo strips, cotton cord', Holder: 'E27', 'Price range': '₹1,200–₹2,500' },
  },
  {
    id: 'table-lamp',
    name: 'Bamboo Table Lamp',
    category: 'home-decor', sub: 'lighting',
    tagline: 'A bedside lamp with a slatted bamboo shade',
    desc: 'A compact lamp with a slatted bamboo shade and a turned bamboo base. Sized for a bedside table or a reading nook.',
    images: [decor('table-lamp.jpg'), decor('table-lamp-2.jpg')],
    sizes: [
      { label: 'Mini · 22 cm', delta: 0 },
      { label: 'Classic · 32 cm', delta: 400 },
      { label: 'Tall · 42 cm', delta: 700 },
    ],
    variants: [{ label: 'Lamp with switch', price: 500, mrp: 699 }],
    rating: 4.6, reviews: 74, badge: 'New', isNew: true,
    features: ['Inline on/off switch', 'Warm-white LED friendly', 'Bulb not included'],
    specs: { Material: 'Bamboo', Holder: 'E14', 'Price range': '₹500–₹1,200' },
  },
  {
    id: 'cups-mugs',
    name: 'Bamboo Cups & Mugs',
    category: 'home-decor', sub: 'kitchen',
    tagline: 'Natural bamboo cups for chai, coffee and juice',
    desc: 'Turned from a single bamboo section and sealed with food-grade lacquer. Light, unbreakable and good-looking on a tray.',
    images: [decor('cups-mugs.jpg'), decor('cups-mugs-2.jpg')],
    sizes: [
      { label: 'Kulhad cup · 150 ml', delta: 0 },
      { label: 'Mug · 300 ml', delta: 250 },
      { label: 'Set of 4 mugs', delta: 500 },
    ],
    variants: [{ label: 'Single', price: 100, mrp: 149 }],
    rating: 4.5, reviews: 141, isNew: true, bestseller: true,
    features: ['Food-grade sealed interior', 'Hand-wash only'],
    specs: { Material: 'Bamboo', 'Price range': '₹100–₹600' },
  },
  {
    id: 'serving-tray',
    name: 'Bamboo Serving Tray',
    category: 'home-decor', sub: 'kitchen',
    tagline: 'A light tray with raised handles for tea and snacks',
    desc: 'A sturdy serving tray with raised edges and cut-out handles. Brings chai and pakoras to the table in one trip.',
    images: [decor('serving-tray.jpg'), decor('serving-tray-2.jpg')],
    sizes: [
      { label: 'Small · 30 × 20 cm', delta: 0 },
      { label: 'Large · 40 × 28 cm', delta: 300 },
    ],
    variants: [{ label: 'Single tray', price: 300, mrp: 449 }],
    rating: 4.7, reviews: 63, isNew: true,
    features: ['Raised edges', 'Cut-out handles', 'Wipe clean'],
    specs: { Material: 'Laminated bamboo', 'Price range': '₹300–₹600' },
  },
  {
    id: 'spoon-spatula',
    name: 'Bamboo Spoon & Spatula Set',
    category: 'home-decor', sub: 'kitchen',
    tagline: 'Non-scratch cooking tools for every kadai',
    desc: 'Spoons, a slotted spatula and a flat turner that will not scratch non-stick pans or leach into hot food.',
    images: [decor('spoon-spatula.jpg'), decor('spoon-spatula-2.jpg')],
    sizes: [
      { label: '3-piece set', delta: 0 },
      { label: '5-piece set', delta: 150 },
      { label: '6-piece set with holder', delta: 250 },
    ],
    variants: [{ label: 'Set', price: 150, mrp: 220 }],
    rating: 4.6, reviews: 188, badge: 'New', isNew: true, bestseller: true,
    features: ['Safe on non-stick', 'Heat-resistant', 'No plastic handles'],
    specs: { Material: 'Bamboo', 'Price range': '₹150–₹400' },
  },
  {
    id: 'ball-pens',
    name: 'Bamboo Ball Pens',
    category: 'home-decor', sub: 'stationery',
    tagline: 'Smooth blue-ink pens in a bamboo barrel',
    desc: 'Click pens with a bamboo barrel and smooth 0.7 mm blue ink. Good for desks, conferences and corporate gifting.',
    images: [decor('ball-pens.jpg')],
    sizes: [
      { label: 'Single pen', delta: 0 },
      { label: 'Pack of 3', delta: 60 },
      { label: 'Pack of 5 with engraving', delta: 100 },
    ],
    variants: [{ label: 'Blue ink', price: 50, mrp: 75 }],
    rating: 4.4, reviews: 219, isNew: true,
    features: ['Refillable', '0.7 mm blue ink', 'Logo engraving for bulk orders'],
    specs: { Material: 'Bamboo barrel', 'Price range': '₹50–₹150' },
  },
  {
    id: 'seed-pencils',
    name: 'Plantable Seed Pencils',
    category: 'home-decor', sub: 'stationery',
    tagline: 'Write it down, then plant it',
    desc: 'When the pencil gets too short, plant the end. The capsule holds tulsi, tomato or marigold seeds.',
    images: [decor('seed-pencils.jpg'), decor('seed-pencils-2.jpg')],
    sizes: [
      { label: 'Single pencil', delta: 0 },
      { label: 'Pack of 5 (mixed seeds)', delta: 30 },
    ],
    variants: [{ label: 'HB graphite', price: 20, mrp: 30 }],
    rating: 4.7, reviews: 332, badge: 'Kids love it', isNew: true, bestseller: true,
    features: ['Seed capsule on the end', 'Tulsi, tomato or marigold', 'Recycled paper body'],
    specs: { Material: 'Recycled paper, seeds', 'Price range': '₹20–₹50' },
  },
  {
    id: 'toothbrush',
    name: 'Bamboo Toothbrush',
    category: 'home-decor', sub: 'care',
    tagline: 'Soft bristles on a compostable bamboo handle',
    desc: 'A bamboo handle with soft, charcoal-infused bristles. The handle composts; the bristles go in dry waste.',
    images: [decor('toothbrush.jpg'), decor('toothbrush-2.jpg')],
    sizes: [
      { label: 'Single', delta: 0 },
      { label: 'Family pack of 4', delta: 60 },
    ],
    variants: [{ label: 'Soft bristles', price: 40, mrp: 60 }],
    rating: 4.6, reviews: 876, badge: 'Bestseller', isNew: true, bestseller: true,
    features: ['Soft charcoal bristles', 'Compostable handle', 'Numbered handles in family pack'],
    specs: { Material: 'Moso bamboo, nylon bristles', 'Price range': '₹40–₹100' },
  },
  {
    id: 'hair-comb',
    name: 'Bamboo Hair Comb',
    category: 'home-decor', sub: 'care',
    tagline: 'Anti-static comb that glides through curls',
    desc: 'A wide-tooth comb with rounded teeth. Bamboo does not build static, so hair stays smooth.',
    images: [decor('hair-comb.jpg'), decor('hair-comb-2.jpg')],
    sizes: [
      { label: 'Wide-tooth', delta: 0 },
      { label: 'Fine-tooth', delta: 0 },
      { label: 'Paddle brush', delta: 110 },
    ],
    variants: [{ label: 'Single', price: 90, mrp: 129 }],
    rating: 4.5, reviews: 164, isNew: true,
    features: ['Anti-static', 'Rounded teeth', 'Sanded smooth by hand'],
    specs: { Material: 'Bamboo', 'Price range': '₹90–₹200' },
  },
]

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)
export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug)
export const startingPrice = (p) => Math.min(...p.variants.map((v) => v.price))
export const startingMrp = (p) => {
  const v = p.variants.reduce((a, b) => (b.price < a.price ? b : a))
  return v.mrp
}
export const discountPct = (price, mrp) => (mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0)
export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')

export const COMPANY = {
  name: 'GreenLife Bamboo',
  legal: 'A unit of Zayd Solutions',
  address: 'Site No. 47/6, Kadusonnappanahalli, Bengaluru, Karnataka 560077',
  whatsapp: '+91 866 005 7014',
  whatsappLink: 'https://wa.me/918660057014?text=' + encodeURIComponent('Hi GreenLife Bamboo, I have a question about your products.'),
  email: 'greenlifebamboo@gmail.com',
  instagram: 'https://www.instagram.com/greenlifebamboo/',
  facebook: 'https://www.facebook.com/p/GreenLife-Bamboo-100088694500184/',
}

// Curated "shop by need" sets used on the home page and as a collection filter
export const USE_SETS = [
  { slug: 'party', name: 'Parties & events', image: gl('ind-catering.jpg'), ids: ['balloon-stick', 'flag-skewer', 'paddle-skewer', 'toothpick', 'lollipop-sticks'] },
  { slug: 'street-food', name: 'Street food & BBQ', image: gl('ind-restaurant.jpg'), ids: ['potato-skewer', 'hot-dog-stick', 'kebab-skewer', 'bamboo-skewer'] },
  { slug: 'cafe', name: 'Cafés & dessert counters', image: gl('ind-cafe.jpg'), ids: ['coffee-stirrers', 'ice-cream-spoon', 'kulfi-sticks', 'popsicle-sticks', 'chopsticks'] },
  { slug: 'plastic-free-home', name: 'A plastic-free home', image: decor('banner-living.jpg'), ids: ['toothbrush', 'hair-comb', 'spoon-spatula', 'cups-mugs', 'earbud-sticks', 'seed-pencils'] },
]
