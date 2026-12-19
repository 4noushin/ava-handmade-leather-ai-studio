export type ProductCategory = 'Bags' | 'Footwear';

export interface LeatherFinish {
  name: string;
  swatch: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  finish: string;
  shortSpec: string;
  description: string;
  image: string;
  alt: string;
  hideSpec: string;
  construction: string;
  dimensionsOrSizing: string;
  leadTime: string;
  availability: string;
  availableFinishes: LeatherFinish[];
}

export interface CustomService {
  id: string;
  service: string;
  details: string;
  turnaround: string;
  price: string;
  numericNote?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  neighborhood: string;
  itemOwned: string;
  yearsOwned: string;
}

export const STUDIO_INFO = {
  brand: 'Ava Handmade Leather',
  slogan: 'Real Leather, Hand-Stitched, Built for Life.',
  city: 'Toronto, Canada',
  address: '418 Ossington Avenue, Suite 2B, Toronto, ON M6J 3A7',
  hours: 'Tuesday – Saturday, 11:00 AM – 6:30 PM EST',
  phoneDisplay: '+1 (416) 555-0194',
  whatsappDigits: '14165550194',
  email: 'studio@avahandmadeleather.ca',
  established: '2016',
};

export const LEATHER_FINISHES: LeatherFinish[] = [
  { name: 'Cognac', swatch: '#8E4B26' },
  { name: 'Chestnut', swatch: '#6B381E' },
  { name: 'Espresso', swatch: '#352218' },
  { name: 'Saddle Tan', swatch: '#A66334' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ossington-saddle-tote',
    name: 'The Ossington Saddle Tote',
    category: 'Bags',
    price: 345,
    finish: 'Cognac',
    shortSpec: '3.2 mm vegetable-tanned hide · Waxed linen saddle stitch',
    description:
      'Cut from a single shoulder of Italian vegetable-tanned hide and sewn entirely by hand with waxed French linen thread. Fits a 15-inch laptop, notebook, and daily essentials while holding its upright silhouette for decades.',
    image: '/src/assets/images/ava_ossington_tote_1797296383475.jpg',
    alt: 'The Ossington Saddle Tote in cognac full-grain leather with hand-stitched handles on a cream stone surface',
    hideSpec: '3.2 mm Full-Grain Italian Vegetable-Tanned Bridle',
    construction: 'Two-needle hand saddle stitch at 7 stitches per inch; beeswax-burnished edges',
    dimensionsOrSizing: '38 cm W × 30 cm H × 13 cm D · Detachable crossbody strap included',
    leadTime: 'In stock · Ships in 2 business days',
    availability: 'Ready to Ship',
    availableFinishes: [LEATHER_FINISHES[0], LEATHER_FINISHES[1], LEATHER_FINISHES[2]],
  },
  {
    id: 'trinity-messenger-satchel',
    name: 'The Trinity Messenger Satchel',
    category: 'Bags',
    price: 420,
    finish: 'Chestnut',
    shortSpec: 'Solid antique brass buckles · Hand-rolled top handle',
    description:
      'Our flagship daily briefcase inspired by heritage postal satchels. Built with twin gusseted compartments, a full-length rear document pocket, and cast brass buckles that age alongside the chestnut leather.',
    image: '/src/assets/images/ava_trinity_satchel_1797296382807.jpg',
    alt: 'The Trinity Messenger Satchel in chestnut brown full-grain leather with solid brass buckles',
    hideSpec: '3.4 mm Full-Grain Harness Leather',
    construction: 'Hand-skived gussets, solid brass rivets, hand-sewn rolled grip handle',
    dimensionsOrSizing: '40 cm W × 29 cm H × 12 cm D · Fits up to 16-inch laptop',
    leadTime: 'Made to order · 7–10 business days',
    availability: 'Small Batch',
    availableFinishes: [LEATHER_FINISHES[1], LEATHER_FINISHES[0], LEATHER_FINISHES[2]],
  },
  {
    id: 'kensington-weekender-duffel',
    name: 'The Kensington Weekender',
    category: 'Bags',
    price: 580,
    finish: 'Espresso',
    shortSpec: 'Carry-on cabin size · Heavy YKK Excella solid brass zip',
    description:
      'Engineered for long weekends and international carry-on travel. Full wrap-around load straps transfer weight evenly across the body of the duffel, preventing seam strain even when packed full.',
    image: '/src/assets/images/ava_kensington_duffel_1797296380906.jpg',
    alt: 'The Kensington Weekender duffel bag in deep espresso full-grain leather with brass fittings',
    hideSpec: '2.8 mm Oil-Tanned Full-Grain Cowhide · Cotton Canvas Lining',
    construction: 'Full-wrap load-bearing straps, solid brass feet, hand-stitched corner reinforcements',
    dimensionsOrSizing: '52 cm W × 28 cm H × 24 cm D · 35 L carry-on compliant',
    leadTime: 'Made to order · 10–14 business days',
    availability: 'Made to Order',
    availableFinishes: [LEATHER_FINISHES[2], LEATHER_FINISHES[1], LEATHER_FINISHES[0]],
  },
  {
    id: 'rosedale-goodyear-derby',
    name: 'The Rosedale Goodyear Derby',
    category: 'Footwear',
    price: 390,
    finish: 'Dark Cognac',
    shortSpec: '360° Goodyear welt · Cork-filled footbed & stacked heel',
    description:
      'A plain-toe derby shaped on our anatomical Toronto last. Built with a vegetable-tanned leather insole and natural cork layer that molds to the exact contour of your foot after the first ten wears.',
    image: '/src/assets/images/ava_rosedale_derby_1797296383282.jpg',
    alt: 'Pair of Rosedale Goodyear Derby dress shoes in burnished dark cognac calfskin on cream travertine',
    hideSpec: 'Full-Grain French Box Calfskin · Vegetable-Tanned Lining',
    construction: '360° Goodyear storm welt, oak-bark leather outsole, resoleable for life',
    dimensionsOrSizing: 'US 7 – 12.5 (Half sizes available · Standard D & Wide E)',
    leadTime: 'In stock in core sizes · 12 days bespoke',
    availability: 'Ready to Ship',
    availableFinishes: [LEATHER_FINISHES[0], LEATHER_FINISHES[2], LEATHER_FINISHES[3]],
  },
  {
    id: 'distillery-chelsea-boot',
    name: 'The Distillery Chelsea Boot',
    category: 'Footwear',
    price: 465,
    finish: 'Espresso',
    shortSpec: 'Wholecut vamp · Storm-welted for Toronto winters',
    description:
      'Cut from a single uninterrupted piece of weather-resistant oiled full-grain hide and sealed with a 360-degree storm welt. Equipped with high-density elastic side gussets and a low-profile rubber-studded leather outsole.',
    image: '/src/assets/images/ava_distillery_chelsea_1797296383199.jpg',
    alt: 'Pair of Distillery Chelsea Boots in deep espresso oiled leather with Goodyear-welted soles',
    hideSpec: '2.2 mm Weather-Treated Oiled Full-Grain Hide',
    construction: 'Wholecut upper, 360° storm welt, stacked leather heel with Vibram top lift',
    dimensionsOrSizing: 'US 7 – 13 (Half sizes available · Custom instep fitting available)',
    leadTime: 'In stock · Ships in 2 business days',
    availability: 'Signature Piece',
    availableFinishes: [LEATHER_FINISHES[2], LEATHER_FINISHES[1]],
  },
  {
    id: 'yorkville-handsewn-loafer',
    name: 'The Yorkville Penny Loafer',
    category: 'Footwear',
    price: 355,
    finish: 'Saddle Tan',
    shortSpec: 'Hand-sewn apron seam · Unlined soft-heel comfort',
    description:
      'Traditional moccasin apron stitching worked by hand with a boar-bristle needle and waxed linen thread. Supple enough for bare-ankle summer travel yet structured cleanly for tailored trousers.',
    image: '/src/assets/images/ava_yorkville_loafer_1797296384030.jpg',
    alt: 'Pair of Yorkville Penny Loafers in warm saddle-tan leather with hand-sewn apron stitching',
    hideSpec: 'Full-Grain Aniline Saddle Calfskin · Breathable Leather Footbed',
    construction: 'Blake-stitched flexible leather sole, hand-sewn apron, stacked heel',
    dimensionsOrSizing: 'US 7 – 12 (Standard D width · Resoleable)',
    leadTime: 'In stock · Ships in 2 business days',
    availability: 'Ready to Ship',
    availableFinishes: [LEATHER_FINISHES[3], LEATHER_FINISHES[0], LEATHER_FINISHES[2]],
  },
];

export const CUSTOM_SERVICES: CustomService[] = [
  {
    id: 'monogramming',
    service: 'Blind or Brass-Foil Monogramming',
    details: 'Up to 3 brass-type initials hand-pressed onto bag straps, interior tabs, or shoe insoles.',
    turnaround: '1 – 2 days',
    price: '$25',
  },
  {
    id: 'custom-strap-hardware',
    service: 'Custom Strap Length & Hardware Swap',
    details: 'Tailored shoulder drop, added luggage pass-through, or upgrade to brushed nickel or solid brass buckles.',
    turnaround: '3 – 5 days',
    price: '$55',
  },
  {
    id: 'goodyear-resole',
    service: 'Goodyear Welt Resoling & Heel Rebuild',
    details: 'Complete cork bed replacement, new oak-bark leather or winter Vibram outsole, and full upper conditioning.',
    turnaround: '7 – 10 days',
    price: '$135',
  },
  {
    id: 'leather-restoration',
    service: 'Deep Leather Cleaning & Re-Burnishing',
    details: 'Salt-stain extraction from Toronto winters, re-waxing seams, edge re-burnishing, and beeswax nourishment.',
    turnaround: '4 – 6 days',
    price: '$65',
  },
  {
    id: 'made-to-measure-footwear',
    service: 'Made-to-Measure Footwear Last Fitting',
    details: 'In-studio foot tracing on Ossington Ave for split sizing, high insteps, or custom hide & thread pairing.',
    turnaround: '3 – 4 weeks',
    price: '$180 + pair',
  },
  {
    id: 'bespoke-bag-commission',
    service: 'Bespoke Bag Pattern Commission',
    details: 'Custom dimensions, tailored laptop or camera dividers, and personal hide selection from our tannery archive.',
    turnaround: '3 – 5 weeks',
    price: 'From $490',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'marcus-halvorsen',
    quote:
      'I used to burn through department-store briefcases every eighteen months on the Queen streetcar. Four Toronto winters later, my Trinity Satchel has deepened into a rich amber patina and every single hand-stitched seam is as tight as day one.',
    author: 'Marcus Halvorsen',
    role: 'Principal Architect',
    neighborhood: 'King West, Toronto',
    itemOwned: 'The Trinity Messenger Satchel',
    yearsOwned: '4 years owned',
  },
  {
    id: 'priya-subramanian',
    quote:
      'Finding dress boots that handle slush on Bay Street without looking bulky felt impossible. Ava fitted my Distillery Chelsea Boots slightly wider at the instep, and after one winter and a quick studio conditioning they still look sharpest in the courtroom.',
    author: 'Priya Subramanian',
    role: 'Corporate Counsel',
    neighborhood: 'Financial District, Toronto',
    itemOwned: 'The Distillery Chelsea Boot',
    yearsOwned: '2 years owned',
  },
  {
    id: 'daniel-kowalski',
    quote:
      'I commissioned the Ossington Tote with a custom interior divider for my medium-format camera and 14-inch laptop. Watching them burnish the edges by hand in their Ossington workshop convinced me—this is genuinely heirloom Canadian craft.',
    author: 'Daniel Kowalski',
    role: 'Industrial Designer',
    neighborhood: 'Leslieville, Toronto',
    itemOwned: 'Bespoke Ossington Saddle Tote',
    yearsOwned: '3 years owned',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
