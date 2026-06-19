// Fallback catalog so the storefront looks and works correctly
// before you've connected a real Sanity dataset.
// Shape matches what the Sanity GROQ query in lib/queries.js returns,
// so swapping to real data later requires no component changes.

const mock = [
  {
    _id: 'm1',
    slug: 'ember-table-lamp',
    name: 'Ember Table Lamp',
    sku: 'FL-0042',
    price: 128,
    details:
      'Hand-spun brass shade with a warm dimmable glow. Solid oak base, weighted for stability on any desk or side table.',
    image: 'https://picsum.photos/seed/ember-lamp/900/900',
  },
  {
    _id: 'm2',
    slug: 'kiln-ceramic-vase',
    name: 'Kiln Ceramic Vase',
    sku: 'FL-0107',
    price: 64,
    details:
      'Wheel-thrown stoneware with a matte sand glaze. Each piece is fired individually, so subtle variation is part of the design.',
    image: 'https://picsum.photos/seed/kiln-vase/900/900',
  },
  {
    _id: 'm3',
    slug: 'fold-leather-tray',
    name: 'Fold Leather Tray',
    sku: 'FL-0118',
    price: 92,
    details:
      'Full-grain leather, hand-folded at the corners with no stitching. Ages and darkens beautifully with use.',
    image: 'https://picsum.photos/seed/fold-tray/900/900',
  },
  {
    _id: 'm4',
    slug: 'drift-wool-throw',
    name: 'Drift Wool Throw',
    sku: 'FL-0203',
    price: 145,
    details:
      'Lambswool throw, loomed in a soft herringbone. Generously sized for a sofa or the foot of a bed.',
    image: 'https://picsum.photos/seed/drift-throw/900/900',
  },
  {
    _id: 'm5',
    slug: 'pour-glass-carafe',
    name: 'Pour Glass Carafe',
    sku: 'FL-0099',
    price: 38,
    details:
      'Borosilicate glass, mouth-blown with a slight asymmetry by design. Holds 1 liter, pairs with our tumblers.',
    image: 'https://picsum.photos/seed/pour-carafe/900/900',
  },
  {
    _id: 'm6',
    slug: 'index-desk-organizer',
    name: 'Index Desk Organizer',
    sku: 'FL-0156',
    price: 56,
    details:
      'Powder-coated steel trays that stack and nest. Modular by design — order one or several to build your own layout.',
    image: 'https://picsum.photos/seed/index-organizer/900/900',
  },
  {
    _id: 'm7',
    slug: 'grain-oak-tray',
    name: 'Grain Oak Tray',
    sku: 'FL-0071',
    price: 78,
    details:
      'Solid white oak, finished with food-safe oil. The grain is left exposed and unique to each board.',
    image: 'https://picsum.photos/seed/grain-tray/900/900',
  },
  {
    _id: 'm8',
    slug: 'notch-bookend-pair',
    name: 'Notch Bookend Pair',
    sku: 'FL-0188',
    price: 49,
    details:
      'Solid cast brass, left unlacquered so it develops a natural patina over time. Sold as a pair.',
    image: 'https://picsum.photos/seed/notch-bookend/900/900',
  },
];

export default mock;
